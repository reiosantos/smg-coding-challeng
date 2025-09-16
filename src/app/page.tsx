"use client"

import {useEffect} from "react";
import {URLS} from "smg/shared/constants";

export default function Home() {
    useEffect(() => {
        if (typeof window) {
            window.location.replace(URLS.LISTING);
        }
    });

    return null;
}
