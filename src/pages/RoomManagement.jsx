import Header from '@/components/Rooms/Header'
import CreateRoom from '@/components/Rooms/CreateRoom'
import FilterAndSearch from '@/components/Rooms/FilterAndSearch'
import AllRoomsTable from '@/components/Rooms/AllRoomsTable'
import RoomTablePagination from '@/components/Rooms/RoomTablePagination'
import axios from 'axios'
import { useEffect, useState } from 'react'


const RoomManagement = () => {
  const [rooms, setRooms] = useState([]);
  const fetchRooms = async () => {
      try {
        const response = await axios.get('http://localhost:5001/api/rooms');
        setRooms(response.data);
        console.log(response.data);
      } catch (error) {
        console.error('Error fetching rooms:', error);
      }
    };

  useEffect(() => {
    let active = true;

    axios.get('http://localhost:5001/api/rooms')
      .then((response) => {
        if (active) setRooms(response.data);
      })
      .catch((error) => {
        console.error('Error fetching rooms:', error);
      });

    return () => {
      active = false;
    };
  }, []);

const [filter, setFilter] = useState({
  search: '',
  status: '',
  type: '',
  gender: ''
});

const filteredRooms = rooms.filter((room) => {
  // Lọc theo từ khóa (Tìm trong số phòng hoặc tên tòa)
  const matchSearch = (room.roomId || '').toLowerCase().includes(filter.search.toLowerCase()) ||
                      room.roomNumber.toLowerCase().includes(filter.search.toLowerCase()) || 
                      room.block.toLowerCase().includes(filter.search.toLowerCase());
  
  // Lọc theo trạng thái, loại phòng, giới tính (Nếu ô nhập trống thì bỏ qua điều kiện này)
  const matchStatus = filter.status ? room.status.toLowerCase() === filter.status.toLowerCase() : true;
  const matchType = filter.type ? room.type.toLowerCase() === filter.type.toLowerCase() : true;
  const matchGender = filter.gender ? room.genderAllocation.toLowerCase() === filter.gender.toLowerCase() : true;

  return matchSearch && matchStatus && matchType && matchGender;
});

const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const updateFilter = (nextFilter) => {
    setFilter(nextFilter);
    setCurrentPage(1);
  };

 const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentRooms = filteredRooms.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredRooms.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 py-4 sm:gap-6 sm:py-6">
        <Header action={<CreateRoom fetchRooms={fetchRooms} />} />

        <section className="space-y-6">
          <FilterAndSearch filter={filter} setFilter={updateFilter} />

          <AllRoomsTable rooms={currentRooms} onChanged={fetchRooms} />
          <RoomTablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            totalItems={filteredRooms.length}
            itemsPerPage={itemsPerPage}
          />
        </section>

      </div>
    </div>
  )
}

export default RoomManagement
