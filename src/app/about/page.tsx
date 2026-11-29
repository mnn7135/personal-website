'use client';

import { PaddingBar } from '@/components/personal-website/padding-bar';
import { IAppConfig, loadAppConfig } from '@/services/configs/app-config.service';
import Image from 'next/image';

const config: IAppConfig = loadAppConfig();
const IMAGE_SIZE = 300;

export default function AboutPage() {
    return (
        <div>
            <div className="p-2 text-3xl font-bold">{config.ABOUT_TITLE}</div>
            <PaddingBar></PaddingBar>
            <br></br>
            <div className="flex flex-row">
                <div>
                    <div></div>
                </div>
                <div>
                    <div className="text-lg">{config.ABOUT_TEXT_ONE}</div>
                </div>
            </div>
            <br></br>
            <div className="flex flex-row">
                <div>
                    <div className="text-lg">{config.ABOUT_TEXT_TWO}</div>
                </div>
            </div>
            <br></br>
            <div>
                <div className="flex justify-center">
                    <Image
                        src={config.PERSONAL_IMG_SRC}
                        alt={config.PERSONAL_IMG_ALT}
                        width={IMAGE_SIZE}
                        height={IMAGE_SIZE}
                    ></Image>
                </div>
            </div>
            <br></br>
        </div>
    );
}
