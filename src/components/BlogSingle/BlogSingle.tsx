import personIcon from "@/assets/images/person-icon.png";
import commentIcon from "@/assets/images/comment-icon.png";
import dateIcon from "@/assets/images/date.png";
import MetaBlogHeading from "./MetaBlogHeading/MetaBlogHeading";
import RelatedArticles from "../elements/RelatedArticles/RelatedArticles";
import Comments from "../Comments/Comments";
import PaginationComponent from "../PaginationComponent/PaginationComponent";
import LeaveComment from "../LeaveComment/LeaveComment";
import SidebarArticles from "../elements/SidebarArticles/SidebarArticles";
import { Article } from "@/constans/interfaces";
import { tags } from "../Info/articles";
import { FaFacebookF, FaPinterestP, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";

const BlogSingle = ({ article } : {article : Article}) => {

  if (!article) {
    return (
      <div className="blog mt-52 mx-auto w-11/12 mb-10 text-center">
        <h1 className="text-3xl font-exo text-black font-semibold">
          Loading article...
        </h1>
      </div>
    );
  }

  return (
    <div className="blog mt-52 mx-auto flex gap-8 relative w-11/12 mb-10">
      <div className="w-10/12">
        <div className="blog-single-heading">
          <h1 className="text-3xl font-exo text-black font-semibold">
            {article.title}
          </h1>
          <div className="meta-heading flex gap-10 items-center my-4">
            <MetaBlogHeading icon={personIcon} by={article.by} />
            <MetaBlogHeading icon={dateIcon} date={article.date} />
            <MetaBlogHeading
              icon={commentIcon}
              commentsCounter={article.commentsCounter}
            />
          </div>
        </div>
        <div className="my-14 w-full">
          <img
            src={article.image.src}
            alt="Article"
            className="w-full rounded-3xl"
          />
          <p className="my-10 font-jost text-lg text-gray">{article.subject}</p>
          <div className="flex gap-x-2 gap-y-5 flex-wrap justify-between items-center">
            <h4 className="font-jost text-lg text-gray">tags:</h4>
            {tags?.map((ele, key) => {
              return (
                <p
                  key={key}
                  className={`font-jost text-lg text-gray border border-solid border-whiteGrey px-5 py-2 rounded
                    ${
                      article.tags.includes(ele)
                        ? "font-semibold bg-whiteGrey text-black"
                        : ""
                    }`}
                >
                  {ele}
                </p>
              );
            })}
          </div>
          <div className="flex gap-4 my-10 items-center">
            <h4 className="font-jost text-lg text-gray">Share:</h4>
            <ul className="list-none flex gap-3">
              <li>
                <a href="#" className="text-gray text-xl hover:text-primary">
                  <FaFacebookF />{' '}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray text-xl hover:text-primary">
                  <FaPinterestP />
                </a>
              </li>
              <li>
                <a href="#" className="text-gray text-xl hover:text-primary">
                  <FaXTwitter />
                </a>
              </li>
              <li>
                <a href="#" className="text-gray text-xl hover:text-primary">
                  <AiFillInstagram />
                </a>
              </li>
              <li>
                <a href="#" className="text-gray text-xl hover:text-primary">
                  <FaYoutube />
                </a>
              </li>
            </ul>
          </div>
          <RelatedArticles baseArticleId={ article.id} />
          <Comments comments={article.comments} />
        </div>
        <div className="flex w-full mb-16">
          <PaginationComponent />
        </div>
        <LeaveComment />
      </div>
      <SidebarArticles BlogSingle={true} />
    </div>
  );
};

export default BlogSingle;
