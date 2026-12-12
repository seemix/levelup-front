'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { animation, assets } from '@/app/[locale]/assets';
import { slideAppearAnimation } from '@/app/[locale]/components/Slider/animations';
import { swiperSettings } from '@/app/[locale]/components/Slider/swiperSettings';
import type { Slide } from '@/app/[locale]/types/slide.type';
import css from './Slider.module.css';

// two art-directed images per slide: fetchPriority, not preload/priority, so only the visible one is fetched
export default function Slider({ slides }: { slides: Slide[] }) {
    const { backendUrl } = assets;
    if (!slides.length) return <main className={css.slider_container} />;

    return (
        <main className={css.slider_container}>
            <motion.div {...animation} variants={slideAppearAnimation}>
                <Swiper {...swiperSettings}>
                    {slides.map((slide, index) => (
                        <SwiperSlide key={slide.id} className={css.image_container}>
                            <div className={css.mobile_only}>
                                <Image
                                    src={`${backendUrl}${slide.verticalImage.url}`}
                                    alt={slide.verticalImage.alt}
                                    placeholder={slide.verticalImage.blurHash ? 'blur' : 'empty'}
                                    blurDataURL={slide.verticalImage.blurHash}
                                    fill
                                    sizes='100vw'
                                    fetchPriority={index === 0 ? 'high' : undefined}
                                    className={css.pic}
                                />
                            </div>
                            <div className={css.desktop_only}>
                                <Image
                                    src={`${backendUrl}${slide.image.url}`}
                                    alt={slide.image.alt}
                                    placeholder={slide.image.blurHash ? 'blur' : 'empty'}
                                    blurDataURL={slide.image.blurHash}
                                    fill
                                    sizes='100vw'
                                    fetchPriority={index === 0 ? 'high' : undefined}
                                    className={css.pic}
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </motion.div>
        </main>
    );
}
