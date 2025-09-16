"use client";

import styles from "./page.module.css";
export default function LocaleSelector({ locale }) {
  console.log(locale);
  const changeLocale = (locale) => {
    window.location.href = `/${locale}`;
  };

  return (
    <div className="flex justify-end items-center ">
      <select onChange={(e) => changeLocale(e.target.value)} value={locale}>
        <option value="en">English</option>
        <option value="zh">中文</option>
      </select>
    </div>
  );
}
