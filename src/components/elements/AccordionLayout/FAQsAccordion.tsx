"use client";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useMediaQuery,
} from "@mui/material";
import { IoIosArrowBack, IoIosArrowDown } from "react-icons/io";
import { AccordionLayoutProps } from "./AccordionLayout";

export default function FAQsAccordion({
  children,
  title,
  closeIt = false,
  hide,
  customStyle,
  expanded,
  onChange,
  setValue,
}: AccordionLayoutProps) {
  const isSmallScreen = useMediaQuery("(max-width:768px)");

  return (
    <Accordion
      expanded={expanded} // controlled
      onChange={onChange} // controlled
      sx={{
        padding: `${
          isSmallScreen && customStyle
            ? "0"
            : isSmallScreen
            ? "20px 5%"
            : customStyle
            ? "0"
            : "5px 30px"
        }`,
        boxShadow: "none",
        background: `${customStyle ? "transparent" : ""}`,
        "&:before": { height: 0 },
        "&.Mui-expanded .MuiAccordionSummary-root h2": {
          color: "#FF782D", // تغيير لون العنوان عند التوسيع
        },
      }}
    >
      <AccordionSummary
        expandIcon={<IoIosArrowDown />}
        aria-controls="panel1-content"
        id="panel1-header"
        sx={{
          padding: customStyle ? "0 8px" : 0,
          background: "var(--light)",
          borderRadius: "6px",
          margin: 0,
          "& .MuiAccordionSummary-content": {
            justifyContent: "space-between",
            alignItems: "center",
            margin: 0,
          },
          "& .MuiAccordionSummary-expandIconWrapper": {
            color: "#9D9D9D",
          },
          "& h2": {
            color: "black",
          },
        }}
      >
        <div className="flex items-center gap-4 text-[16px] font-semibold">
          {hide && (
            <button
              className="text-[18px] font-semibold"
              onClick={() => setValue && setValue(0)}
            >
              <IoIosArrowBack />
            </button>
          )}
          <h2 className="font-semibold">{title}</h2>
        </div>
      </AccordionSummary>

      <AccordionDetails sx={{ padding: "0", marginTop: customStyle ? "8px" : "0" }}>
        {children}
      </AccordionDetails>
    </Accordion>
  );
}
