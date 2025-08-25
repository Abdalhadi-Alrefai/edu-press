  "use client";
  import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    useMediaQuery,
  } from "@mui/material";
  import { IoIosArrowBack, IoIosArrowDown } from "react-icons/io";

export interface AccordionLayoutProps {
  children?: React.ReactNode;
  title: string;
  count?: number;
  time?: number;
  closeIt?: boolean;
  hide?: boolean;
  customStyle?: boolean;
  setValue?: (val: number) => void;

  expanded?: boolean;
  onChange?: () => void;
}

export default function AccordionLayout({
  children,
  title,
  count,
  time,
  closeIt = false,
  hide,
  customStyle,
  setValue,
  expanded,
  onChange,
}: AccordionLayoutProps) {
  const isSmallScreen = useMediaQuery("(max-width:768px)");

  return (
    <Accordion
      expanded={expanded} 
      onChange={onChange} 
      sx={{
        padding: `${
          isSmallScreen && customStyle
            ? "0"
            : isSmallScreen
            ? "0 5%"
            : customStyle
            ? "0"
            : "0 24px"
        }`,
        borderRadius: "8px",
        boxShadow: "none",
        background: `${customStyle ? "transparent" : ""}`,
        "&:before": { height: 0 },
      }}
    >
      <AccordionSummary
        expandIcon={<IoIosArrowDown className="text-[#9D9D9D]" />}
        aria-controls="panel1-content"
        id="panel1-header"
        sx={{
          flexDirection: "row-reverse",
          padding: customStyle ? "0 8px" : 0,
          background: "var(--light)",
          borderRadius: "8px",
          margin: 0,
          "& .MuiAccordionSummary-content": {
            flexDirection: isSmallScreen ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isSmallScreen ? "flex-start" : "center",
            gap: isSmallScreen ? "6px" : "0",
            width: "100%",
            margin: 0,
          },
          "& .MuiAccordionSummary-expandIconWrapper": {
            color: "var(--main-color)",
            marginRight: "8px",
          },
        }}
      >
        <div className="flex items-center gap-3">
          {hide && (
            <button
              className="text-[18px] font-semibold"
              onClick={() => setValue && setValue(0)}
            >
              <IoIosArrowBack />
            </button>
          )}
          <h2 className="font-semibold text-base">{title}</h2>
        </div>

        <div className="flex gap-5">
          <h2 className="font-normal text-gray text-base">
            {count}
            <span className="ml-1">Lessons</span>
          </h2>
          <h2 className="font-normal text-gray text-base">
            {time}
            <span className="ml-1">Mins</span>
          </h2>
        </div>
      </AccordionSummary>

      <AccordionDetails sx={{ padding: "0", marginTop: customStyle ? "8px" : "0" }}>
        {children}
      </AccordionDetails>
    </Accordion>
  );
}
