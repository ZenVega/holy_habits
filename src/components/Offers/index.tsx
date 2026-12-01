/** @jsxImportSource @emotion/react */
"use client";

import { content } from "@/assets/content";
import Chapter from "@/components/section";
import Specials from "@/components/section/Specials";

const Offers = () => (
  <>
    {/* One "Offers" heading at the top, above the specials. */}
    <Specials index={0} title={content["offers"].title} />
    <Chapter
      key={"offers"}
      content={content["offers"]}
      index={1}
      hideTitle
    />
    <Chapter key={"move"} content={content["move"]} index={2} />
  </>
);

export default Offers;
