'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { animation } from '@/app/[locale]/assets';
import desktopImage from '@/app/[locale]/assets/desktop.webp';
import mobileImage from '@/app/[locale]/assets/mobile.webp';
import { slideAppearAnimation } from '@/app/[locale]/components/Slider/animations';
import { swiperSettings } from '@/app/[locale]/components/Slider/swiperSettings';
import css from './Slider.module.css';

// TODO: temporary until the backend is up — return the slides from /slides (image + verticalImage).
export default function Slider() {
    return (
        <main className={css.slider_container}>
            <motion.div {...animation} variants={slideAppearAnimation}>
                <Swiper {...swiperSettings}>
                    <SwiperSlide className={css.image_container}>
                        <div className={css.mobile_only}>
                            <Image src={mobileImage} alt='' placeholder='blur' fill priority className={css.pic} />
                        </div>
                        <div className={css.desktop_only}>
                            <Image src={desktopImage} alt='' placeholder='blur' fill priority className={css.pic} />
                        </div>
                    </SwiperSlide>
                </Swiper>
            </motion.div>
        </main>
    );
}
