"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Button,
} from "@mui/material";
import { IoMdCheckmark, IoMdLock } from "react-icons/io";
import fileIcon from "@/assets/images/fileIcon.png";

interface AccordionTableProps {
  Lessons?: string[];
  LessonsTime?: string[];
  currentLessonIndex?: number;
  descriptions?: string[];
  showStep?: number;
  currentStep?: number;
}

export default function AccordionTable({
  Lessons = [],
  LessonsTime = [],
  currentLessonIndex = 1,
  descriptions = [],
  showStep,
  currentStep,
}: AccordionTableProps) {
  if (showStep !== undefined && currentStep !== undefined) {
    if (showStep !== currentStep) return null;

    return (
      <TableContainer
        component={Paper}
        sx={{ boxShadow: "none" }}
        className="font-poppins"
      >
        <div className="flex flex-col gap-2 p-4">
          {descriptions.map((desc, i) => (
            <div key={i} className="text-gray-600 text-lg">
              {desc}
            </div>
          ))}
        </div>
      </TableContainer>
    );
  }

  return (
    <TableContainer
      component={Paper}
      sx={{ boxShadow: "none" }}
      className="font-poppins"
    >
      <Table
        sx={{
          borderCollapse: "separate",
          borderSpacing: 0,
          "& td, & th": { border: 0 },
        }}
      >
        <TableBody>
          {Lessons.map((Lesson, rowIndex) => {
            const isAvailable = rowIndex <= currentLessonIndex;

            return (
              <TableRow
                key={rowIndex}
                className="transition-colors hover:bg-gray-50"
                sx={{ display: { xs: "block", md: "table-row" } }}
              >
                <TableCell
                  colSpan={4}
                  sx={{ border: 0, display: { xs: "block", md: "table-cell" } }}
                >
                  <div className="grid md:grid-cols-[1fr_100px_60px_30px] items-center w-full gap-4">
                    {/* Lesson Name */}
                    <div
                      className="flex items-center gap-2 font-medium"
                      style={{
                        color:
                          rowIndex === currentLessonIndex
                            ? "#FF782D"
                            : rowIndex < currentLessonIndex
                            ? "black"
                            : "gray",
                      }}
                    >
                      <img src={fileIcon.src} alt="" />
                      {Lesson}
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Preview Button */}
                      <Button
                        variant="contained"
                        disabled={!isAvailable}
                        sx={{
                          backgroundColor: isAvailable ? "#2580D5" : "#A0AEC0",
                          color: "#fff",
                          textTransform: "none",
                          fontWeight: 500,
                          paddingX: 3,
                          paddingY: 0.5,
                          marginRight:5,
                          "&:hover": {
                            backgroundColor: isAvailable
                              ? "#0056b3"
                              : "#A0AEC0",
                          },
                        }}
                      >
                        Preview
                      </Button>

                      {/* Lesson Time */}
                      <span
                        className="whitespace-nowrap text-sm mr-5"
                        style={{ color: "#555555", minWidth: "20px", display: "inline-block" }}
                      >
                        {LessonsTime[rowIndex]}
                      </span>

                      {/* Icon */}
                      <span style={{ color: "#555555" }}>
                        {isAvailable ? (
                          <IoMdCheckmark />
                        ) : (
                          <IoMdLock className="text-gray-400 text-lg" />
                        )}
                      </span>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
