import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

import { Avatar, AvatarImage } from "../ui/avatar";

import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

import { Edit2, MoreHorizontal, Trash2 } from "lucide-react";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CompaniesTable = () => {
  const { companies, searchCompanyByText } = useSelector(
    (store) => store.company,
  );

  const navigate = useNavigate();

  const [filterCompany, setFilterCompany] = useState(companies);

  // ===============================
  // FILTER COMPANIES
  // ===============================
  useEffect(() => {
    const filteredCompany = companies?.filter((company) => {
      if (!searchCompanyByText) {
        return true;
      }

      return company?.companyName
        ?.toLowerCase()
        .includes(searchCompanyByText.toLowerCase());
    });

    setFilterCompany(filteredCompany);
  }, [companies, searchCompanyByText]);

  // ===============================
  // DELETE COMPANY
  // ===============================
  const deleteCompanyHandler = async (companyId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this company?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await axios.delete(
        `https://job-portal-262g.onrender.com/api/v1/company/delete/${companyId}`,
        {
          withCredentials: true,
        },
      );

      if (response.data.success) {
        alert("Company deleted successfully");

        // Remove deleted company from table immediately
        setFilterCompany((prevCompanies) =>
          prevCompanies.filter((company) => company._id !== companyId),
        );

        // Reload page so Redux company list is also updated
        window.location.reload();
      }
    } catch (error) {
      console.log(error);

      alert(error?.response?.data?.message || "Failed to delete company");
    }
  };

  return (
    <div>
      <Table>
        <TableCaption>A list of your recent registered companies</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Logo</TableHead>

            <TableHead>Name</TableHead>

            <TableHead>Date</TableHead>

            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filterCompany &&
            filterCompany.map((company) => (
              <TableRow key={company._id}>
                {/* ===============================
                                    COMPANY LOGO
                                =============================== */}

                <TableCell>
                  <Avatar>
                    <AvatarImage
                      src={
                        company?.logo ||
                        "https://th.bing.com/th/id/OIP.NU9zscMHAn83CpLA9fDjrgHaHa?rs=1&pid=ImgDetMain"
                      }
                    />
                  </Avatar>
                </TableCell>

                {/* ===============================
                                    COMPANY NAME
                                =============================== */}

                <TableCell>{company?.companyName}</TableCell>

                {/* ===============================
                                    CREATED DATE
                                =============================== */}

                <TableCell>
                  {company?.createdAt ? company.createdAt.split("T")[0] : ""}
                </TableCell>

                {/* ===============================
                                    ACTIONS
                                =============================== */}

                <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger className="cursor-pointer">
                      <MoreHorizontal />
                    </PopoverTrigger>

                    <PopoverContent className="w-36">
                      <div className="flex flex-col gap-3">
                        {/* ===============================
                                                    EDIT
                                                =============================== */}

                        <div
                          onClick={() =>
                            navigate(`/admin/companies/${company._id}`)
                          }
                          className="flex items-center gap-2 cursor-pointer hover:text-blue-600"
                        >
                          <Edit2 className="w-4 h-4" />

                          <span>Edit</span>
                        </div>

                        {/* ===============================
                                                    DELETE
                                                =============================== */}

                        <div
                          onClick={() => deleteCompanyHandler(company._id)}
                          className="flex items-center gap-2 cursor-pointer text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />

                          <span>Delete</span>
                        </div>
                      </div>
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

export default CompaniesTable;
