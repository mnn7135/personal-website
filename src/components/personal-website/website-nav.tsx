'use client';

import * as React from 'react';
import Link from 'next/link';

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger
} from '@/components/ui/navigation-menu';
import {
    CloudFogIcon,
    CloudLightning,
    CloudRainIcon,
    CloudSnowIcon,
    CloudyIcon,
    LoaderIcon,
    MenuIcon,
    MoonStarIcon,
    PawPrintIcon,
    SunIcon,
    WindIcon
} from 'lucide-react';
import { Button } from '../ui/button';
import { useWeatherContext } from '../providers/weatherDataProvider';
import { loadWeatherConfig } from '@/services/configs/weather-config.service';
import { loadAppConfig } from '@/services/configs/app-config.service';

export function WebsiteNavagationMenu() {
    const { liveWeatherData, analysisService } = useWeatherContext();
    const todayWeatherData = liveWeatherData ? liveWeatherData[0] : null;
    const weatherConfig = loadWeatherConfig();
    const config = loadAppConfig();
    const WEATHER_ICON_SIZE = 192;

    // A helper function to get the correct icon for the weather condition.
    function getWeatherIcon(weatherCondition: string) {
        switch (weatherCondition) {
            case weatherConfig.WEATHER_SUNNY:
                return <SunIcon size={WEATHER_ICON_SIZE} />;
            case weatherConfig.WEATHER_CLOUDS:
                return <CloudyIcon size={WEATHER_ICON_SIZE} />;
            case weatherConfig.WEATHER_PARTLY_CLOUDS:
                return <CloudyIcon size={WEATHER_ICON_SIZE} />;
            case weatherConfig.WEATHER_STORM:
                return <CloudLightning size={WEATHER_ICON_SIZE} />;
            case weatherConfig.WEATHER_RAIN:
                return <CloudRainIcon size={WEATHER_ICON_SIZE} />;
            case weatherConfig.WEATHER_SNOW:
                return <CloudSnowIcon size={WEATHER_ICON_SIZE} />;
            case weatherConfig.WEATHER_CLEAR:
                return <MoonStarIcon size={WEATHER_ICON_SIZE} />;
            case weatherConfig.WEATHER_WIND:
                return <WindIcon size={WEATHER_ICON_SIZE} />;
            case weatherConfig.WEATHER_FOG:
                return <CloudFogIcon size={WEATHER_ICON_SIZE} />;
            case weatherConfig.WEATHER_BREEZE:
                return <WindIcon size={WEATHER_ICON_SIZE} />;
            case 'LOADING':
                return <LoaderIcon size={WEATHER_ICON_SIZE}></LoaderIcon>;
        }
    }

    return (
        <div className="flex flex-row flex-wrap justify-between bg-gray-300 pt-2">
            <NavigationMenu viewport={false}>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>
                            <MenuIcon></MenuIcon>
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="absolute z-100 w-55">
                            <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                                <li className="row-span-3">
                                    <NavigationMenuLink asChild>
                                        <a
                                            className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                                            href={config.WEATHER_PAGE_ROUTE}
                                        >
                                            <div className="">
                                                {getWeatherIcon(
                                                    analysisService?.getCurrentWeatherCondition() ??
                                                        ''
                                                )}
                                            </div>
                                            <div className="mt-4 mb-2 text-lg font-medium">
                                                {config.WEATHER_TITLE}
                                            </div>
                                            <p className="text-muted-foreground text-sm leading-tight">
                                                {`${todayWeatherData?.tempf ? Math.round(todayWeatherData?.tempf) : '-'} ${config.DEGREE_FAHRENHEIGHT} `}
                                                {analysisService?.getCurrentWeatherCondition() ??
                                                    config.LOADING}
                                            </p>
                                        </a>
                                    </NavigationMenuLink>
                                </li>
                                <ListItem
                                    href={config.HOME_PAGE_ROUTE}
                                    title={config.HOME_PAGE_TITLE}
                                >
                                    {config.HOME_DESCRIPTION}
                                </ListItem>
                                <ListItem
                                    href={config.WEATHER_GRAPHS_PAGE_ROUTE}
                                    title={config.WEATHER_GRAPHS_PAGE_TITLE}
                                >
                                    {config.WEATHER_GRAPHS_DESCRIPTION}
                                </ListItem>
                                <ListItem
                                    href={config.ABOUT_PAGE_ROUTE}
                                    title={config.ABOUT_PAGE_TITLE}
                                >
                                    {config.ABOUT_DESCRIPTION}
                                </ListItem>
                                <ListItem
                                    href={config.WEATHER_RADAR_PAGE_ROUTE}
                                    title={config.WEATHER_RADAR_PAGE_TITLE}
                                >
                                    {config.WEATHER_RADAR_DESCRIPTION}
                                </ListItem>
                                <ListItem
                                    href={config.CONTACT_PAGE_ROUTE}
                                    title={config.CONTACT_PAGE_TITLE}
                                >
                                    {config.CONTACT_DESCRIPTION}
                                </ListItem>
                            </ul>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
            <div className="m-2 flex flex-row">
                <div className="mt-1">
                    <PawPrintIcon size={'20'} />
                </div>
                <div className={'text-2xl font-bold'}>{config.WEBSITE_NAME}</div>
            </div>
            <div className="flex flex-col pr-2">
                <div>
                    {`${todayWeatherData?.tempf ? Math.round(todayWeatherData?.tempf) : '-'} ${config.DEGREE_FAHRENHEIGHT} `}
                    {analysisService?.getCurrentWeatherCondition() ?? config.LOADING}
                </div>
                <div>
                    <Button size={'sm'} variant={'outline'}>
                        {config.WEATHER_LOCATION}
                    </Button>
                </div>
            </div>
        </div>
    );
}

function ListItem({
    title,
    children,
    href,
    ...props
}: React.ComponentPropsWithoutRef<'li'> & { href: string }) {
    return (
        <li {...props}>
            <NavigationMenuLink asChild>
                <Link href={href}>
                    <div className="text-sm leading-none font-medium">{title}</div>
                    <div className="text-muted-foreground line-clamp-2 text-sm leading-snug">
                        {children}
                    </div>
                </Link>
            </NavigationMenuLink>
        </li>
    );
}
