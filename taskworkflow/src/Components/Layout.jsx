import React from 'react';
import { GlobalHeader } from './GlobalHeader';
import { GlobalFooter } from './GlobalFooter';
import { MouseTrailer } from './MouseTrailer';

export function Layout({ children }) {
    return (
        <div className="layout-root">
            <MouseTrailer />
            <GlobalHeader />
            <div className="layout-content">
                {children}
            </div>
            <GlobalFooter />
        </div>
    );
}
