/** @jsxImportSource @emotion/react */
"use client";

import Image from "next/image";
import Link from "next/link";
import { css } from "@emotion/react";
import { colors } from "@/styles/colors";
import { formatDate, PostType } from "@/assets/posts";
import { styles as chapterStyles } from "@/components/section";
import Arrow from "./Arrow";

const Post = ({ post }: { post: PostType }) => {
  return (
    <article css={[chapterStyles.section, styles.section]}>
      <div css={styles.wrapper}>
        <Link css={styles.back} href="/blog">
          <Arrow direction="left" />
          Alle Beiträge
        </Link>
        <header css={styles.header}>
          <time css={styles.date} dateTime={post.date}>
            {formatDate(post.date)}
          </time>
          <h1 css={[chapterStyles.heading, styles.title]}>{post.title}</h1>
        </header>
        {post.image && (
          <div css={styles.imageWrapper}>
            <Image
              src={post.image.src}
              fill={true}
              alt={post.image.alt || ""}
              sizes="(min-width: 768px) 680px, 100vw"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        )}
        <div css={[chapterStyles.textWrapper, styles.text]}>
          {post.blocks.map((block, i) => (
            <p
              css={chapterStyles.text}
              key={i}
              dangerouslySetInnerHTML={{ __html: block }}
            />
          ))}
        </div>
      </div>
    </article>
  );
};

const styles = {
  section: css({
    background: "white",
    minHeight: "100vh",
    alignItems: "flex-start",
  }),
  wrapper: css({
    width: "100%",
    maxWidth: 680,
    padding: "0 1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    "@media (min-width: 768px)": {
      padding: "0",
    },
  }),
  back: css({
    display: "inline-flex",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    fontSize: 14,
    fontWeight: 600,
    color: colors.blue,
    transition: "opacity 0.2s ease",
    "&:hover": {
      opacity: 0.75,
    },
  }),
  header: css({
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    textAlign: "left",
  }),
  date: css({
    fontSize: 13,
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
    color: colors.blue,
    fontWeight: 600,
  }),
  title: css({
    "@media (min-width: 768px)": {
      textAlign: "left",
    },
  }),
  imageWrapper: css({
    position: "relative",
    width: "100%",
    aspectRatio: "4 / 3",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
  }),
  text: css({
    margin: 0,
    maxWidth: "none",
  }),
};

export default Post;
