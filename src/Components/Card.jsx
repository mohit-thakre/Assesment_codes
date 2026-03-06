import React, { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";

const Card = () => {
  const [data, setData] = useState([]);

  const fetchh = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    console.log(data);

    setData(data);
  };

  const [loading, setLoading] = useState(true);
  setTimeout(() => {
    setLoading(false);
  }, 5000);

  useEffect(() => {
    fetchh();
  }, []);

  const start = 0;
  const end = 6;
  const filterData = data.slice(0, 6);

  const deleteData = (id) => {
    const filterDelete = data.filter((item) => item.id != id);
    console.log("item deleted");
    setData(filterDelete);
  };

  const nextPage = () => {
    const filterData_ = data.slice(start, end);

    setData(filterData_);
  };

  const PrevPage = (start, end) => {
    const filterData = data.slice(start, end);
    setData(filterData);
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  function renderData() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = data.slice(startIndex, endIndex);

    return (
      <div className=" flex gap-3 flex-wrap w-full justify-center items-center ">
        {currentItems.map((item) => (
          <div class="flex flex-col justify-between md:p-4 leading-normal border-2">
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-heading">
              {item.title.substr(0, 20)}
            </h5>
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-heading">
              {item.userId}
            </h5>
            <p class="mb-6 text-body">{item.body.substr(0, 60)}</p>
            <div>
              <button
                type="button"
                onClick={() => deleteData(item.id)}
                class="inline-flex cursor-pointer bg-red-400 items-center w-auto text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  function goToNextPage() {
    renderData();

    setCurrentPage((prevPage) => prevPage + 1);
  }

  function goToPrevPage() {
    setCurrentPage((prevPage) => (prevPage - 1 > 0 ? prevPage - 1 : prevPage));
  }

  return (
    <div>
      {loading ? (
        <div class="grid min-h-[140px] w-full place-items-center overflow-x-scroll rounded-lg p-6 lg:overflow-visible">
          <svg
            class="text-gray-300 animate-spin"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
          >
            <path
              d="M32 3C35.8083 3 39.5794 3.75011 43.0978 5.20749C46.6163 6.66488 49.8132 8.80101 52.5061 11.4939C55.199 14.1868 57.3351 17.3837 58.7925 20.9022C60.2499 24.4206 61 28.1917 61 32C61 35.8083 60.2499 39.5794 58.7925 43.0978C57.3351 46.6163 55.199 49.8132 52.5061 52.5061C49.8132 55.199 46.6163 57.3351 43.0978 58.7925C39.5794 60.2499 35.8083 61 32 61C28.1917 61 24.4206 60.2499 20.9022 58.7925C17.3837 57.3351 14.1868 55.199 11.4939 52.5061C8.801 49.8132 6.66487 46.6163 5.20749 43.0978C3.7501 39.5794 3 35.8083 3 32C3 28.1917 3.75011 24.4206 5.2075 20.9022C6.66489 17.3837 8.80101 14.1868 11.4939 11.4939C14.1868 8.80099 17.3838 6.66487 20.9022 5.20749C24.4206 3.7501 28.1917 3 32 3L32 3Z"
              stroke="currentColor"
              stroke-width="5"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path>
            <path
              d="M32 3C36.5778 3 41.0906 4.08374 45.1692 6.16256C49.2477 8.24138 52.7762 11.2562 55.466 14.9605C58.1558 18.6647 59.9304 22.9531 60.6448 27.4748C61.3591 31.9965 60.9928 36.6232 59.5759 40.9762"
              stroke="currentColor"
              stroke-width="5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="text-gray-900"
            ></path>
          </svg>
        </div>
      ) : (
        <div className=" w-full">
          <div className=" flex gap-3 flex-wrap w-full justify-center items-center ">
            {renderData()}
          </div>
          <div className=" flex justify-center items-center gap-5 my-5">
            <button
              className=" py-1 px-3 rounded-2xl bg-green-500 "
              onClick={() => goToPrevPage()}
            >
              {" "}
              Prev{" "}
            </button>
            <button
              className=" py-1 px-3 rounded-2xl bg-blue-500 "
              onClick={() => goToNextPage()}
            >
              {" "}
              Next{" "}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Card;
