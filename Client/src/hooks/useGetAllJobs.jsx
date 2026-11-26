import { setAllJobs } from "@/redux/jobSlice";
import { JOB_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetAllJobs = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAllJobs = async () => {
      try {
        const response = await axios.get(`${JOB_API_END_POINT}/get`, {
          withCredentials: true,
        });

        console.log("FULL RESPONSE:", response.data);
        console.log("JOBS FROM BACKEND:", response.data.jobs);
        console.log("NUMBER OF JOBS:", response.data.jobs?.length);

        if (response.data.success) {
          dispatch(setAllJobs(response.data.jobs || []));
        }
      } catch (error) {
        console.error(
          "GET JOBS ERROR:",
          error?.response?.data || error.message,
        );
      }
    };

    fetchAllJobs();
  }, [dispatch]);
};

export default useGetAllJobs;
