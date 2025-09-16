"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useTranslations } from "next-intl";
import Polaroid from "@/components/polaroid/page";
// import {getTranslations} from 'next-intl/server'; // 异步组件使用

export default function HomePage() {
  const t = useTranslations(); // 传入命名空间
  // const t = await getTranslations();
  const changeLanguage = (lang) => {
    // 切换语言
    window.location.href = `/${lang}`;
  };

  return (
    <div className={styles.page}>
      <Polaroid />
      <h1 onClick={() => changeLanguage("en")}>{t("index.title")}</h1>
      <p>{t("index.description")}</p>
    </div>
  );
}
