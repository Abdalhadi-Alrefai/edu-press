"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import articles from "@/components/Info/articles";
import { Article } from "@/constans/interfaces";
import NavBar from "@/components/NavBar/NavBar";
import BreakCrumb from "@/components/BreakCrumb/BreakCrumb";
import Footer from "@/components/Footer/Footer";
import BlogSingle from "@/components/BlogSingle/BlogSingle";

const BlogSinglePage = () => {
  const { blogId } = useParams();
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    if (!blogId) return;

    const foundArticle = articles.find((a) => a.id === Number(blogId));
    console.log("Found Article:", foundArticle);
    setArticle(foundArticle || null);
  }, [blogId]);

  return (
    <>
      <div className="header fixed top-0 w-full z-50">
        <NavBar />
        {article && (
          <BreakCrumb
            breakLinks={[
              { title: "Homepage", href: "home" },
              { title: "Blog", href: "blog" },
              { title: article.title, href: `blog/${article.id}` },
            ]}
          />
        )}
      </div>

      {article ? <BlogSingle article={article} /> : <p>Article not found</p>}

      <Footer />
    </>
  );
};

export default BlogSinglePage;
