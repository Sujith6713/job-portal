import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

import { MoreHorizontal } from "lucide-react";

import { useSelector, useDispatch } from "react-redux";

import { setAllApplicants } from "@/redux/applicationSlice";

import { toast } from "sonner";

import axios from "axios";

import { APPLICANT_API_END_POINT } from "@/utils/constant";

const shortListingStatus = ["Accepted", "Rejected"];

const JobApplicantsTable = () => {
  const dispatch = useDispatch();

  const { allApplicants } = useSelector((store) => store.application);

  const [updatingId, setUpdatingId] = useState(null);

  // ===============================
  // UPDATE APPLICATION STATUS
  // ===============================
  const statusHandler = async (status, id) => {
    try {
      setUpdatingId(id);

      const response = await axios.post(
        `${APPLICANT_API_END_POINT}/status/${id}/update`,
        {
          status,
        },
        {
          withCredentials: true,
        },
      );

      if (response.data.success) {
        toast.success(response.data.message);

        // Update status immediately in Redux
        const updatedApplications = allApplicants.applications.map(
          (application) =>
            application._id === id
              ? {
                  ...application,
                  status: status.toLowerCase(),
                }
              : application,
        );

        dispatch(
          setAllApplicants({
            ...allApplicants,
            applications: updatedApplications,
          }),
        );
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message || "Failed to update application status",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <Table>
        <TableCaption>A list of your recent applied users</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>FullName</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {allApplicants?.applications?.map((item) => (
            <TableRow key={item._id}>
              {/* FULL NAME */}
              <TableCell>{item?.applicant?.fullname}</TableCell>

              {/* EMAIL */}
              <TableCell>{item?.applicant?.email}</TableCell>

              {/* CONTACT */}
              <TableCell>{item?.applicant?.phoneNumber}</TableCell>

              {/* RESUME */}
              <TableCell>
                {item?.applicant?.profile?.resume ? (
                  <a
                    className="hover:text-blue-600 cursor-pointer"
                    href={item.applicant.profile.resume}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.applicant.profile.resumeOriginalName}
                  </a>
                ) : (
                  <span>NA</span>
                )}
              </TableCell>

              {/* DATE */}
              <TableCell>
                {item?.createdAt ? item.createdAt.split("T")[0] : ""}
              </TableCell>

              {/* STATUS */}
              <TableCell>
                <span
                  className={
                    item?.status === "accepted"
                      ? "text-green-600 font-medium"
                      : item?.status === "rejected"
                        ? "text-red-600 font-medium"
                        : "text-gray-600"
                  }
                >
                  {item?.status
                    ? item.status.charAt(0).toUpperCase() + item.status.slice(1)
                    : "Pending"}
                </span>
              </TableCell>

              {/* ACTION */}
              <TableCell className="text-right">
                <Popover>
                  <PopoverTrigger disabled={updatingId === item._id}>
                    <MoreHorizontal className="cursor-pointer" />
                  </PopoverTrigger>

                  <PopoverContent className="w-32">
                    {shortListingStatus.map((status, index) => (
                      <div
                        key={index}
                        onClick={() => statusHandler(status, item._id)}
                        className="flex w-fit items-center my-2 cursor-pointer hover:text-blue-600"
                      >
                        <span>
                          {updatingId === item._id ? "Updating..." : status}
                        </span>
                      </div>
                    ))}
                  </PopoverContent>
                </Popover>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default JobApplicantsTable;
