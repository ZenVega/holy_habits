/** @jsxImportSource @emotion/react */
"use client";

import Image from "next/image";
import Link from "next/link";
import { css } from "@emotion/react";
import { colors } from "@/styles/colors";
import { formatDate, sortedPosts } from "@/assets/posts";
import { styles as chapterStyles } from "@/components/section";
import Arrow from "./Arrow";

const PostList = () => {
  return (
    <section css={[chapterStyles.section, styles.section]} id="blog">
      <div css={styles.wrapper}>
        <h2 css={chapterStyles.heading}>On Paper</h2>
        <ul css={styles.list}>
          {sortedPosts.map((post) => (
            <li key={post.slug}>
              <Link css={styles.card} href={`/blog/${post.slug}`}>
                {post.image && (
                  <div css={styles.imageWrapper}>
                    <Image
                      src={post.image.src}
                      fill={true}
                      alt={post.image.alt || ""}
                      sizes="(min-width: 768px) 440px, 100vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                )}
                <div css={styles.cardText}>
                  <time css={styles.date} dateTime={post.date}>
                    {formatDate(post.date)}
                  </time>
                  <h3 css={styles.title}>{post.title}</h3>
                  <p css={styles.excerpt}>{post.excerpt}</p>
                  <span css={styles.more}>
                    Weiterlesen <Arrow direction="right" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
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
    maxWidth: 1024,
    padding: "0 1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    "@media (min-width: 768px)": {
      padding: "0 4rem",
      gap: "3rem",
    },
  }),
  list: css({
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "2rem",
    "@media (min-width: 768px)": {
      gridTemplateColumns: "1fr 1fr",
      gap: "3rem",
    },
  }),
  card: css({
    display: "flex",
    flexDirection: "column",
    height: "100%",
    background: "rgba(255, 255, 255, 0.5)",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    color: colors.text,
    transition: "transform 0.2s ease, background 0.2s ease",
    "&:hover": {
      transform: "translateY(-2px)",
      background: "rgba(255, 255, 255, 0.8)",
    },
  }),
  imageWrapper: css({
    position: "relative",
    width: "100%",
    aspectRatio: "4 / 3",
  }),
  cardText: css({
    padding: "1.25rem 1.5rem 1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  }),
  date: css({
    fontSize: 13,
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
    color: colors.blue,
    fontWeight: 600,
  }),
  title: css({
    fontSize: 20,
    fontWeight: 700,
    margin: 0,
    letterSpacing: "0.02em",
  }),
  excerpt: css({
    lineHeight: 1.7,
    color: "#2a2a28",
  }),
  more: css({
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 14,
    fontWeight: 600,
    color: colors.orange,
  }),
};

export default PostList;
