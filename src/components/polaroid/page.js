"use client";

import styles from "./page.module.css";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export default function Banner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoPlayIntervalRef = useRef(null);
  const polaroids = [
    {
      id: 1,
      img: "https://picsum.photos/140/200?r=1",
    },
    {
      id: 2,
      img: "https://picsum.photos/140/200?r=2",
    },
    {
      id: 3,
      img: "https://picsum.photos/140/200?r=3",
    },
    {
      id: 4,
      img: "https://picsum.photos/140/200?r=4",
    },
    {
      id: 5,
      img: "https://picsum.photos/140/200?r=5",
    },
  ];

  // 更新轮播图布局
  const updateCarousel = useCallback(() => {
    const cards = document.querySelectorAll(".polaroid");
    cards.forEach((card, index) => {
      // 计算相对位置
      const position =
        (index - currentIndex + polaroids.length) % polaroids.length;

      // 移除所有位置类
      card.classList.remove(
        "left",
        "left2",
        "center",
        "right",
        "right2",
        "hidden"
      );

      // 根据位置设置不同的类
      if (position === 0) {
        card.classList.add("center");
      } else if (position === 1) {
        card.classList.add("right2");
      } else if (position === 2) {
        card.classList.add("right");
      } else if (position === polaroids.length - 1) {
        card.classList.add("left2");
      } else if (position === polaroids.length - 2) {
        card.classList.add("left");
      } else {
        card.classList.add("hidden");
      }
    });
  }, [currentIndex, polaroids.length]);

  // 设置自动播放
  const setupAutoPlay = useCallback(() => {
    // 清除定时器
    if (autoPlayIntervalRef.current) {
      clearInterval(autoPlayIntervalRef.current);
    }
    autoPlayIntervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % polaroids.length);
    }, 3000); // 3s 切换
  }, [polaroids.length]);

  // 初始化布局和自动播放
  useEffect(() => {
    setupAutoPlay();

    // 清理函数
    return () => {
      // 清除定时器
      if (autoPlayIntervalRef.current) {
        clearInterval(autoPlayIntervalRef.current);
      }
    };
  }, [setupAutoPlay]);

  // 当 currentIndex 变化时更新轮播布局
  useEffect(() => {
    updateCarousel();
  }, [currentIndex, updateCarousel]);

  // 鼠标悬停时暂停自动播放
  const handleMouseEnter = () => {
    if (autoPlayIntervalRef.current) {
      clearInterval(autoPlayIntervalRef.current);
    }
  };

  // 鼠标离开时恢复自动播放
  const handleMouseLeave = () => {
    setupAutoPlay();
  };

  return (
    <div
      className={`${styles.container} h-[500px] w-full flex justify-center items-center`}
    >
      <div
        className={`relative w-full h-full flex justify-center items-center`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {polaroids.map((m, idx) => (
          <div
            key={idx}
            className={`absolute rounded-[10px] overflow-hidden 
              md:top-[110px] max-md:top-[170px] 
              max-md:w-[144px] max-md:h-[170px] md:w-[244px] md:h-[290px] 
              shadow-lg polaroid
              transition-all duration-300 ease-in-out
              `}
          >
            <Image
              src={m.img}
              alt={`polaroid_${m.id}`}
              width={144}
              height={170}
              className="block md:hidden w-full h-full object-cover"
            />
            <Image
              src={m.img}
              alt={`polaroid_${m.id}`}
              width={244}
              height={290}
              className="hidden md:block w-full h-full object-cover"
            />
          </div>
        ))}
        {/* 指针 */}
        <div
          className={`indicator-box absolute z-10 flex justify-center items-center gap-[5px]
           md:bottom-[120px] max-md:bottom-[170px]`}
        >
          {polaroids.map((m, idx) => (
            <div
              key={idx}
              className={`indicator-item  h-[4px] rounded-[2px] 
                ${
                  idx === currentIndex
                    ? "bg-white md:w-[30px] max-md:w-[16px]"
                    : "bg-slate-400 md:w-[20px] max-md:w-[10px]"
                }
                transition-all duration-300 ease-in-out
                `}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
