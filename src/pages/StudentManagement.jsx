import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import Header from '@/components/Students/Header'
import FilterAndSearch from '@/components/Students/FilterAndSearch'
import AllStudentsTable from '@/components/Students/AllStudentsTable'
import StudentTablePagination from '@/components/Students/StudentTablePagination'

const STUDENTS_API = 'http://localhost:5001/api/students'
const ROOMS_API = 'http://localhost:5001/api/rooms'
const ITEMS_PER_PAGE = 10

function StudentManagement() {
  const [students, setStudents] = useState([])
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [filter, setFilter] = useState({
    search: '',
    gender: '',
    roomStatus: ''
  })

  const fetchStudents = async () => {
    try {
      const { data } = await axios.get(STUDENTS_API)
      setStudents(data)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể tải danh sách sinh viên')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    Promise.all([axios.get(STUDENTS_API), axios.get(ROOMS_API)])
      .then(([studentsResponse, roomsResponse]) => {
        if (!active) return
        setStudents(studentsResponse.data)
        setRooms(roomsResponse.data)
      })
      .catch((error) => {
        if (!active) return
        toast.error(error.response?.data?.message || 'Không thể tải dữ liệu sinh viên')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const updateFilter = (nextFilter) => {
    setFilter(nextFilter)
    setCurrentPage(1)
  }

  const filteredStudents = useMemo(() => {
    const search = filter.search.trim().toLowerCase()

    return students.filter((student) => {
      const matchesSearch =
        !search ||
        [student.studentId, student.fullName, student.email, student.phone]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(search))
      const matchesGender =
        !filter.gender || student.gender === filter.gender
      const matchesRoom =
        !filter.roomStatus ||
        (filter.roomStatus === 'assigned'
          ? Boolean(student.currentRoom)
          : !student.currentRoom)

      return matchesSearch && matchesGender && matchesRoom
    })
  }, [students, filter])

  const totalPages = Math.ceil(filteredStudents.length / ITEMS_PER_PAGE)
  const firstIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentStudents = filteredStudents.slice(
    firstIndex,
    firstIndex + ITEMS_PER_PAGE
  )

  return (
    <div className="min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 py-4 sm:gap-6 sm:py-6">
        <Header totalStudents={students.length} />

        <section className="space-y-6">
          <FilterAndSearch filter={filter} setFilter={updateFilter} />

          <AllStudentsTable
            students={currentStudents}
            rooms={rooms}
            onChanged={fetchStudents}
            loading={loading}
          />

          <StudentTablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredStudents.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </section>

      </div>
    </div>
  )
}

export default StudentManagement
