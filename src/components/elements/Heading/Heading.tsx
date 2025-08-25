import Link from "next/link";
import Button from "../Button/Button";
import "./HeadingStyle.css";

interface HeadProps { 
    title : string,
    desc ?: string,
    buttonText : string,
    buttonTo : string
}

const Heading = ({ title, desc, buttonText, buttonTo } : HeadProps) => {
  return (
    <div className="heading h-20 w-full flex justify-between items-center max-md:justify-center max-md:text-center">
      <div className="flex flex-col justify-between gap-3">
        <h1 className="font-exo text-3xl font-semibold text-black">{title}</h1>
        <p className="text-gray text-lg">{desc}</p>
      </div>
      <Link href={buttonTo}>
        <Button buttonText={buttonText} className="" />
      </Link>
    </div>
  );
};

export default Heading;
