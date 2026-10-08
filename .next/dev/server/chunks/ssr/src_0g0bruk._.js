module.exports = [
"[project]/src/app/resume/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResumePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/portfolioData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.js [app-ssr] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/globe.js [app-ssr] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function ResumePage() {
    const [isDarkMode, setIsDarkMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setMounted(true);
        const hasDarkClass = document.documentElement.classList.contains('dark');
        const storedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const activeDark = storedTheme === 'dark' || !storedTheme && systemPrefersDark || hasDarkClass;
        setIsDarkMode(activeDark);
        if (activeDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);
    const toggleTheme = ()=>{
        const nextDark = !isDarkMode;
        setIsDarkMode(nextDark);
        if (nextDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    };
    const handlePrint = ()=>{
        window.print();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] py-8 px-4 sm:px-6 lg:px-8 print:bg-white print:text-black print:p-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-4xl lg:max-w-5xl mx-auto mb-6 flex items-center justify-between print:hidden font-mono text-xs",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "retro-btn",
                        children: "[ ← Back to Home ]"
                    }, void 0, false, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: toggleTheme,
                                type: "button",
                                "aria-label": "Toggle Theme",
                                className: "retro-btn cursor-pointer",
                                children: mounted ? isDarkMode ? '☀️ [ Light Mode ]' : '🌙 [ Dark Mode ]' : '[ Theme ]'
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handlePrint,
                                type: "button",
                                className: "retro-btn cursor-pointer",
                                children: "[ Print / Save as PDF ]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/resume/page.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-4xl lg:max-w-5xl mx-auto bg-white dark:bg-[#161b22] border border-[#333333] dark:border-[#3d444d] p-8 sm:p-10 lg:p-12 shadow-xs print:border-none print:shadow-none print:p-0 print:bg-white print:text-black",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "border-b border-slate-300 dark:border-slate-700 pb-5 mb-5 print:border-slate-300",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl sm:text-3xl font-mono font-bold tracking-tight text-slate-900 dark:text-white print:text-black m-0",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].name
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-semibold font-mono text-blue-700 dark:text-blue-400 print:text-blue-700 mt-1 mb-0",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].title
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400 print:text-slate-600 mt-2.5 font-mono",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                className: "w-3.5 h-3.5 text-slate-500"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 87,
                                                columnNumber: 15
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].location
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 86,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "•"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 90,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: `tel:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].phone.replace(/[^0-9+]/g, '')}`,
                                        className: "flex items-center gap-1 hover:underline text-slate-700 dark:text-slate-300 print:text-slate-700",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                className: "w-3.5 h-3.5 text-slate-500"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 95,
                                                columnNumber: 15
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].phone
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 91,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "•"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].email}`,
                                        className: "flex items-center gap-1 hover:underline text-slate-700 dark:text-slate-300 print:text-slate-700",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                                className: "w-3.5 h-3.5 text-slate-500"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 103,
                                                columnNumber: 15
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].email
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 99,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "•"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 106,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].blogUrl,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        className: "flex items-center gap-1 hover:underline text-blue-700 dark:text-blue-400 print:text-slate-700 font-semibold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                                                className: "w-3.5 h-3.5 text-slate-500"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 113,
                                                columnNumber: 15
                                            }, this),
                                            "webtechversion2.web.app ↗"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 107,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-2 print:text-black print:border-slate-200",
                                children: "Professional Summary"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 121,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed print:text-slate-800 m-0",
                                children: "Full Stack (MERN) Developer with 1+ years of hands-on production experience building practical web applications and enterprise systems. Assistant Software Developer at Optimize Innovation — engineered real-time multi-monitor Live Stream and Screen Video Recording modules for an enterprise Employee Management platform. BCA graduate from Amity University."
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-3 print:text-black print:border-slate-200",
                                children: "Work Experience"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 131,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EMPLOYMENT_RECORDS"].map((exp)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 print:text-black",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono",
                                                                children: exp.role
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/resume/page.tsx",
                                                                lineNumber: 139,
                                                                columnNumber: 21
                                                            }, this),
                                                            " ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-normal text-slate-600 dark:text-slate-400 print:text-slate-600",
                                                                children: [
                                                                    "| ",
                                                                    exp.company,
                                                                    ", ",
                                                                    exp.location
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/resume/page.tsx",
                                                                lineNumber: 139,
                                                                columnNumber: 67
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 138,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-mono text-xs text-slate-500 dark:text-slate-400 print:text-slate-500 font-medium",
                                                        children: exp.period
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 141,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 137,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "list-disc list-inside mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300 leading-relaxed print:text-slate-800",
                                                children: exp.responsibilities.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: item
                                                    }, idx, false, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 145,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 143,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, exp.id, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 136,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-3 print:text-black print:border-slate-200",
                                children: "Key Projects"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 155,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROJECT_CASE_FILES"].map((proj)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pb-3 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 print:text-black",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2 flex-wrap",
                                                        children: [
                                                            proj.liveUrl || proj.githubUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: proj.liveUrl || proj.githubUrl,
                                                                target: "_blank",
                                                                rel: "noreferrer",
                                                                className: "hover:underline hover:text-blue-600 dark:hover:text-blue-400 text-slate-900 dark:text-slate-100 print:text-black font-mono font-bold transition-colors inline-flex items-center gap-1 cursor-pointer",
                                                                title: `Open ${proj.title}`,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: proj.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                                        lineNumber: 171,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                                        className: "w-3 h-3 text-slate-400 dark:text-slate-500 inline print:hidden"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                                        lineNumber: 172,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/resume/page.tsx",
                                                                lineNumber: 164,
                                                                columnNumber: 23
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono",
                                                                children: proj.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/resume/page.tsx",
                                                                lineNumber: 175,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-normal text-xs text-slate-500 dark:text-slate-400 print:text-slate-500 font-mono",
                                                                children: [
                                                                    "(",
                                                                    proj.techStack.slice(0, 4).join(', '),
                                                                    ")"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/resume/page.tsx",
                                                                lineNumber: 177,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 162,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2 print:hidden",
                                                        children: [
                                                            proj.liveUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: proj.liveUrl,
                                                                target: "_blank",
                                                                rel: "noreferrer",
                                                                className: "retro-btn text-[11px] py-0.5 px-2 font-mono font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-900 inline-flex items-center gap-1",
                                                                children: "[ Live Preview ↗ ]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/resume/page.tsx",
                                                                lineNumber: 184,
                                                                columnNumber: 23
                                                            }, this),
                                                            proj.githubUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: proj.githubUrl,
                                                                target: "_blank",
                                                                rel: "noreferrer",
                                                                className: "retro-btn text-[11px] py-0.5 px-2 font-mono font-semibold inline-flex items-center gap-1",
                                                                children: "[ GitHub ↗ ]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/resume/page.tsx",
                                                                lineNumber: 194,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/resume/page.tsx",
                                                        lineNumber: 182,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 161,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed print:text-slate-800 m-0",
                                                children: proj.problem
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 205,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, proj.id, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 160,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 154,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-5 grid grid-cols-1 sm:grid-cols-2 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-2 print:text-black print:border-slate-200",
                                        children: "Education"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 216,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm font-bold font-mono text-slate-900 dark:text-slate-100 print:text-black m-0",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].education.degree
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 219,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-600 dark:text-slate-400 print:text-slate-600 mt-0.5 m-0 font-mono",
                                        children: [
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].education.institution,
                                            " • ",
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].education.status
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 222,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 215,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-2 print:text-black print:border-slate-200",
                                        children: "Certifications"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 228,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm font-bold font-mono text-slate-900 dark:text-slate-100 print:text-black m-0",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].certification.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 231,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-600 dark:text-slate-400 print:text-slate-600 mt-0.5 m-0 font-mono",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolioData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PERSONAL_INFO"].certification.issuer
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 234,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 227,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 214,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xs font-bold font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1 mb-2 print:text-black print:border-slate-200",
                                children: "Technical Proficiencies"
                            }, void 0, false, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 242,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed print:text-slate-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "m-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "text-slate-900 dark:text-white font-mono font-semibold print:text-black",
                                                children: "Frontend:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 247,
                                                columnNumber: 15
                                            }, this),
                                            " JavaScript (ES6+), TypeScript, React.js, Next.js (14/15), HTML5, CSS3, Tailwind CSS, Bootstrap 5, Material UI, Redux Toolkit, Zustand, Responsive Design"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 246,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "m-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "text-slate-900 dark:text-white font-mono font-semibold print:text-black",
                                                children: "Backend:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 250,
                                                columnNumber: 15
                                            }, this),
                                            " Node.js, Express.js, RESTful API Design, WebSockets, Socket.io (Live Multi-Monitor Streaming & Chat), JWT Authentication, RBAC (Role-Based Access Control), Zod Schema Validation"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 249,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "m-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "text-slate-900 dark:text-white font-mono font-semibold print:text-black",
                                                children: "Databases & Caching:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 253,
                                                columnNumber: 15
                                            }, this),
                                            " MongoDB, Mongoose ODM, PostgreSQL, Prisma ORM, Redis (In-Memory Caching & Session Sync), Query Optimization, Compound Indexing"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 252,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "m-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "text-slate-900 dark:text-white font-mono font-semibold print:text-black",
                                                children: "DevOps & Cloud:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 256,
                                                columnNumber: 15
                                            }, this),
                                            " Git, GitHub, Docker, Postman, AWS (S3, EC2 Basics), Vercel, Render, Firebase Hosting & DB, Linux environment"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 255,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "m-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "text-slate-900 dark:text-white font-mono font-semibold print:text-black",
                                                children: "Languages & CS:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/resume/page.tsx",
                                                lineNumber: 259,
                                                columnNumber: 15
                                            }, this),
                                            " JavaScript, TypeScript, Java, Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Normalization"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/resume/page.tsx",
                                        lineNumber: 258,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/resume/page.tsx",
                                lineNumber: 245,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/resume/page.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/resume/page.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/resume/page.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/data/portfolioData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ARCHITECTURE_PRINCIPLES",
    ()=>ARCHITECTURE_PRINCIPLES,
    "DEVELOPER_JOURNEY",
    ()=>DEVELOPER_JOURNEY,
    "DOSSIER_META",
    ()=>DOSSIER_META,
    "DOSSIER_STATS",
    ()=>DOSSIER_STATS,
    "EMPLOYMENT_RECORDS",
    ()=>EMPLOYMENT_RECORDS,
    "EXPERIENCES",
    ()=>EXPERIENCES,
    "PERSONAL_INFO",
    ()=>PERSONAL_INFO,
    "PROJECTS",
    ()=>PROJECTS,
    "PROJECT_CASE_FILES",
    ()=>PROJECT_CASE_FILES,
    "SKILL_CATEGORIES",
    ()=>SKILL_CATEGORIES,
    "SKILL_INVENTORY",
    ()=>SKILL_INVENTORY,
    "STATS",
    ()=>STATS,
    "SYSTEM_BLUEPRINT_NODES",
    ()=>SYSTEM_BLUEPRINT_NODES
]);
const DOSSIER_META = {
    documentId: "DOC-REF // MS-MERN-8942",
    fileSeries: "ENGINEERING CANDIDATE DOSSIER",
    classification: "VERIFIED FULL STACK ENGINEER",
    revision: "v2026.4",
    statusStamp: "OPEN TO SOFTWARE ENGINEERING ROLES",
    statusTone: "emerald",
    securityStamp: "AUTHENTIC RECORD",
    dateLogged: "2026"
};
const PERSONAL_INFO = {
    name: "Mohit Sharma",
    title: "Full Stack MERN Developer • Assistant Software Developer",
    shortRole: "Full Stack MERN Developer",
    experienceSummary: "1 Years (Production)",
    currentCompany: "Optimize Innovation",
    currentRole: "Assistant Software Developer",
    email: "mohit.sharma327043@gmail.com",
    phone: "+91-9625184227",
    location: "Delhi, India",
    blogUrl: "https://webtechversion2.web.app",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    availability: "Open to Software Engineering Roles & Opportunities",
    yearsExperience: "1 Years",
    portraitImage: "/images/mohit_portrait.jpeg",
    bioHeadline: "I’m a Full Stack Developer focused on building practical web applications using modern web technologies.",
    shortBio: "Assistant Software Developer at Optimize Innovation with 1 years of professional experience. Specialist in React/Next.js frontends, Node.js/Express backends, MongoDB databases, and WebSockets/Socket.io real-time streaming engines.",
    aboutParagraphs: [
        "Hello! My name is Mohit Sharma. I am a Full Stack Developer based in Delhi, India. I hold a Bachelor of Computer Applications (BCA) degree from Amity University and have 1 years of professional software engineering experience.",
        "Currently, I work as an Assistant Software Developer at Optimize Innovation. In my day-to-day work, I build real-time streaming modules, multi-monitor video capture pipelines, and scalable administrative features for an enterprise Employee Management platform. Prior to this, I completed a frontend engineering internship at iDESIGN.market, where I optimized React interfaces and helped increase user session engagement by 25%.",
        "I enjoy building software from end to end — from designing clean MongoDB schemas and writing robust Node.js/Express APIs to crafting responsive, accessible user interfaces in React and Next.js. I am particularly interested in real-time WebSockets, low-latency streaming, and clean architectural design.",
        "Currently learning & focusing on: Deepening my understanding of Data Structures & Algorithms, Scalable System Design, Redis caching strategies, and distributed microservices.",
        "My Career Goal: To work with a collaborative, high-standard engineering team on challenging software problems, building systems that scale and deliver real value."
    ],
    education: {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Amity University",
        status: "Graduation (2026)",
        year: "2026",
        code: "EDU-BCA-AMITY-2026"
    },
    certification: {
        title: "Full Stack Web Development Certification",
        issuer: "6 Months Certification Course",
        code: "CERT-FS-MERN-6M",
        status: "Completed"
    },
    quickMetadata: [
        {
            label: "Location",
            value: "Delhi, India"
        },
        {
            label: "Experience",
            value: "1 Years (Production)"
        },
        {
            label: "Current Role",
            value: "Assistant Software Developer"
        },
        {
            label: "Company",
            value: "Optimize Innovation"
        },
        {
            label: "Primary Stack",
            value: "MERN + TypeScript"
        },
        {
            label: "Education",
            value: "BCA, Amity University (2026)"
        },
        {
            label: "Status",
            value: "Open to Software Engineering Roles & Opportunities"
        }
    ]
};
const DOSSIER_STATS = [
    {
        label: "Production Experience",
        value: "1 YRS",
        subtext: "Optimize Innovation & iDESIGN.market",
        iconName: "Briefcase",
        fileRef: "EXP-LOG-01"
    },
    {
        label: "User Engagement Uplift",
        value: "+25%",
        subtext: "Delivered at iDESIGN.market via React optimizations",
        iconName: "TrendingUp",
        fileRef: "METRIC-ENG-25"
    },
    {
        label: "Primary Stack",
        value: "MERN",
        subtext: "Next.js, React, Node.js, Express, MongoDB, TS",
        iconName: "FolderKanban",
        fileRef: "CASE-ARCH-03"
    },
    {
        label: "Academic Degree",
        value: "BCA",
        subtext: "Amity University (2026)",
        iconName: "GraduationCap",
        fileRef: "ACAD-BCA-2026"
    }
];
const EMPLOYMENT_RECORDS = [
    {
        id: "exp-optimize-fulltime",
        fileCode: "REC // OI-FT-2025",
        role: "Assistant Software Developer",
        company: "Optimize Innovation",
        location: "Delhi, India",
        period: "Sep 2025 — Present",
        type: "Full-time",
        current: true,
        keyHighlight: "Live Streaming module & Multi-Screen Video Recording pipeline",
        responsibilities: [
            "Architected and implemented a low-latency Live Streaming module enabling real-time streaming from multiple workstation displays concurrently inside an enterprise Employee Management platform.",
            "Engineered an independent Multi-Screen Video Recording pipeline to capture, encode, and securely store multi-monitor employee activity without degrading client system performance.",
            "Built real-time WebSockets and REST APIs for bi-directional data synchronization,live connections"
        ],
        techUsed: [
            "React.js",
            "Node.js",
            "Express.js",
            "WebSockets",
            "Socket.io",
            "MongoDB",
            "REST APIs",
            "TypeScript"
        ],
        verificationStamp: "ACTIVE PRODUCTION RECORD"
    },
    {
        id: "exp-optimize-intern",
        fileCode: "REC // OI-INT-2025",
        role: "Assistant Software Developer Intern",
        company: "Optimize Innovation",
        location: "Delhi, India",
        period: "Apr 2025 — Sep 2025",
        type: "Internship",
        current: false,
        keyHighlight: "Reusable UI components & REST endpoints",
        responsibilities: [
            "Developed reusable, high-performance UI components and backend REST endpoints for the Employee Management platform.",
            "Implemented client-side caching, optimistic state updates, and robust error boundaries across administrative dashboard screens.",
            "Collaborated with senior engineers on code reviews, Git workflows, and API specifications."
        ],
        techUsed: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Tailwind CSS",
            "Git"
        ],
        verificationStamp: "COMPLETED & PROMOTED"
    },
    {
        id: "exp-idesign-intern",
        fileCode: "REC // IDM-INT-2024",
        role: "Frontend Developer Intern",
        company: "iDESIGN.market",
        location: "Gurugram, India",
        period: "Apr 2024 — Jul 2024",
        type: "Internship",
        current: false,
        keyHighlight: "Increased user session engagement by 25%",
        responsibilities: [
            "Built responsive, interactive React.js interfaces that increased user session engagement by 25%.",
            "Integrated RESTful API services with client-side caching, optimistic UI updates, and role-based route guards.",
            "Contributed to a collaborative social platform with secure JWT-based authentication flows."
        ],
        techUsed: [
            "React.js",
            "Tailwind CSS",
            "JavaScript (ES6+)",
            "REST APIs",
            "JWT Auth",
            "Redux"
        ],
        verificationStamp: "VERIFIED COMPLETION"
    }
];
const SKILL_INVENTORY = [
    {
        name: "Frontend Development",
        code: "INV-FE",
        iconName: "Layout",
        description: "Modern component architecture, responsive UI, state management, and styling",
        skills: [
            {
                name: "JavaScript (ES6+)",
                level: "Advanced",
                highlight: true,
                categoryTag: "Language"
            },
            {
                name: "TypeScript",
                level: "Advanced",
                highlight: true,
                categoryTag: "Language"
            },
            {
                name: "React.js",
                level: "Advanced",
                highlight: true,
                categoryTag: "Library"
            },
            {
                name: "Next.js (14/15)",
                level: "Advanced",
                highlight: true,
                categoryTag: "Framework"
            },
            {
                name: "HTML5",
                level: "Advanced",
                highlight: true,
                categoryTag: "Core"
            },
            {
                name: "CSS3",
                level: "Advanced",
                highlight: true,
                categoryTag: "Core"
            },
            {
                name: "Tailwind CSS",
                level: "Advanced",
                highlight: true,
                categoryTag: "Styling"
            },
            {
                name: "Bootstrap 5",
                level: "Proficient",
                categoryTag: "UI System"
            },
            {
                name: "Material UI",
                level: "Proficient",
                categoryTag: "UI System"
            },
            {
                name: "Redux Toolkit",
                level: "Advanced",
                highlight: true,
                categoryTag: "State"
            },
            {
                name: "Zustand",
                level: "Advanced",
                highlight: true,
                categoryTag: "State"
            },
            {
                name: "Responsive Design",
                level: "Advanced",
                categoryTag: "Design"
            }
        ]
    },
    {
        name: "Backend & Real-Time Logic",
        code: "INV-BE",
        iconName: "Server",
        description: "RESTful API design, real-time live streaming, authentication, and validation",
        skills: [
            {
                name: "Node.js",
                level: "Advanced",
                highlight: true,
                categoryTag: "Runtime"
            },
            {
                name: "Express.js",
                level: "Advanced",
                highlight: true,
                categoryTag: "Framework"
            },
            {
                name: "RESTful API Design",
                level: "Advanced",
                highlight: true,
                categoryTag: "Architecture"
            },
            {
                name: "WebSockets",
                level: "Advanced",
                highlight: true,
                categoryTag: "Protocol"
            },
            {
                name: "Socket.io (Live Multi-Monitor Streaming & Chat)",
                level: "Advanced",
                highlight: true,
                categoryTag: "Real-Time"
            },
            {
                name: "JWT Authentication",
                level: "Advanced",
                highlight: true,
                categoryTag: "Security"
            },
            {
                name: "RBAC (Role-Based Access Control)",
                level: "Advanced",
                categoryTag: "Security"
            },
            {
                name: "Zod Schema Validation",
                level: "Advanced",
                highlight: true,
                categoryTag: "Validation"
            }
        ]
    },
    {
        name: "Databases & Caching",
        code: "INV-DB",
        iconName: "Database",
        description: "Document models, relational databases, query optimization, and in-memory caching",
        skills: [
            {
                name: "MongoDB",
                level: "Advanced",
                highlight: true,
                categoryTag: "NoSQL DB"
            },
            {
                name: "Mongoose ODM",
                level: "Advanced",
                highlight: true,
                categoryTag: "ODM"
            },
            {
                name: "PostgreSQL",
                level: "Proficient",
                highlight: true,
                categoryTag: "SQL DB"
            },
            {
                name: "Prisma ORM",
                level: "Proficient",
                categoryTag: "ORM"
            },
            {
                name: "Redis (In-Memory Caching & Session Sync)",
                level: "Proficient",
                highlight: true,
                categoryTag: "In-Memory"
            },
            {
                name: "Query Optimization",
                level: "Advanced",
                categoryTag: "Database"
            },
            {
                name: "Compound Indexing",
                level: "Advanced",
                categoryTag: "Database"
            }
        ]
    },
    {
        name: "DevOps, Tools & Infrastructure",
        code: "INV-OPS",
        iconName: "Cloud",
        description: "Version control workflows, containerization, cloud hosting, and environments",
        skills: [
            {
                name: "Git",
                level: "Advanced",
                highlight: true,
                categoryTag: "VCS"
            },
            {
                name: "GitHub",
                level: "Advanced",
                highlight: true,
                categoryTag: "VCS"
            },
            {
                name: "Docker",
                level: "Proficient",
                highlight: true,
                categoryTag: "DevOps"
            },
            {
                name: "Postman",
                level: "Advanced",
                categoryTag: "API Testing"
            },
            {
                name: "AWS (S3, EC2 Basics)",
                level: "Proficient",
                highlight: true,
                categoryTag: "Cloud"
            },
            {
                name: "Vercel",
                level: "Advanced",
                categoryTag: "Hosting"
            },
            {
                name: "Render",
                level: "Advanced",
                categoryTag: "Hosting"
            },
            {
                name: "Firebase Hosting & DB",
                level: "Advanced",
                categoryTag: "BaaS"
            },
            {
                name: "Linux environment",
                level: "Proficient",
                categoryTag: "OS"
            }
        ]
    },
    {
        name: "Languages & CS Fundamentals",
        code: "INV-CS",
        iconName: "Code2",
        description: "Core programming languages, algorithmic problem solving, and OOP paradigms",
        skills: [
            {
                name: "JavaScript",
                level: "Advanced",
                highlight: true,
                categoryTag: "Language"
            },
            {
                name: "TypeScript",
                level: "Advanced",
                highlight: true,
                categoryTag: "Language"
            },
            {
                name: "Java",
                level: "Proficient",
                categoryTag: "Language"
            },
            {
                name: "Data Structures & Algorithms",
                level: "Advanced",
                highlight: true,
                categoryTag: "CS Core"
            },
            {
                name: "Object-Oriented Programming (OOP)",
                level: "Advanced",
                highlight: true,
                categoryTag: "CS Core"
            },
            {
                name: "Database Normalization",
                level: "Advanced",
                categoryTag: "CS Core"
            }
        ]
    }
];
const PROJECT_CASE_FILES = [
    {
        id: "ai-resume-builder",
        fileRefNumber: "FILE-CASE // 001-AI",
        title: "AI Resume Builder & Resume Tracker",
        tagline: "A Fully function Resume Tracker with AI Resume Generation and Tracking",
        category: "Real-Time / AI",
        status: "LIVE SAAS",
        problem: "A Fully function Resume Tracker in which users can create their own resume by filling Resume details and generate their Resume with the Help of AI and store in Database and also track their Resume Changes and Updates as well",
        solution: "Built a full-stack SaaS platform utilizing Gemini AI API to generate professional resumes, store application state in MongoDB, and track updates seamlessly with Next.js App Router.",
        architecture: "Next.js (App Router), React.js, TypeScript, Node.js, Tailwind CSS, Gemini API, Vercel, MongoDB",
        contribution: "Engineered AI generation workflow, resume detail persistence in MongoDB, responsive UI with Tailwind CSS, and edge deployment on Vercel.",
        result: "Live SaaS with AI-assisted resume generation and real-time revision tracking.",
        techStack: [
            "Next.js (App Router)",
            "React.js",
            "TypeScript",
            "Node.js",
            "Tailwind CSS",
            "Gemini API",
            "Vercel",
            "MongoDB"
        ],
        imagePath: "/images/project_resume_builder.jpg",
        liveUrl: "https://ai-resume-builder-omega-ochre.vercel.app",
        githubUrl: "https://github.com",
        metrics: "AI Resume Generation & Database Revision Tracking",
        architectureHighlights: [
            "AI Prompt Engine powered by Gemini API",
            "Next.js App Router with React Server Components",
            "MongoDB Database Persistence & Change Tracking",
            "Responsive UI styled with Tailwind CSS"
        ]
    },
    {
        id: "social-media-platform",
        fileRefNumber: "FILE-CASE // 002-RTS",
        title: "Real-Time Social Media Application",
        tagline: "Modern Fullstack Social Media Platform with Redis, Sockets & AWS S3",
        category: "Full Stack",
        status: "LIVE SAAS",
        problem: "Modern Fullstack Social Media Application with all the features of social media and also have Proper Archeture and code Structure as well also used Redis, Socket.io for Real-Time Communication and Many More Features also use AWS S3 for storing images and Videos",
        solution: "Architected a full-featured social platform with Socket.io real-time feeds, Redis caching layer, AWS S3 media bucket storage, and robust MongoDB indexing.",
        architecture: "React.js, Node.js, Express.js, MongoDB, Socket.io, Tailwind CSS, Firebase, Redis, AWS S3",
        contribution: "Built real-time messaging and notifications via Socket.io, Redis caching engine, AWS S3 multi-media upload integration, and structured MVC Express backend.",
        result: "High-performance real-time social networking platform with cloud media storage.",
        techStack: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Socket.io",
            "Tailwind CSS",
            "Firebase",
            "Redis",
            "AWS S3"
        ],
        imagePath: "/images/project_social_media.jpg",
        liveUrl: "https://socialmedia-cbf5f.web.app",
        githubUrl: "https://github.com",
        metrics: "Real-Time WebSockets, Redis Cache & AWS S3 Storage",
        architectureHighlights: [
            "Socket.io Real-Time Event Communication",
            "Redis In-Memory Caching & Session Sync",
            "AWS S3 Cloud Media Storage for Images & Videos",
            "Firebase & MongoDB Hybrid Persistence"
        ]
    },
    {
        id: "webtech-blog-webapp",
        fileRefNumber: "FILE-CASE // 003-BLOG",
        title: "WebTech Blog WebApp",
        tagline: "Modern Web Application for Blogs with CRUD, Likes, Comments, Saves & OTP Auth",
        category: "Full Stack",
        status: "PRODUCTION DEPLOYED",
        problem: "A Modern Web Application for Blogs in which user can perform CURD for blog creation and also build a Like ,comment and Save feature for blog creation and also build a proper login andsignup feature using OTP Verification",
        solution: "Developed a comprehensive blogging platform with full CRUD capabilities, rich interaction tools (like, comment, bookmark/save), visual chart metrics, and secure OTP-based authentication.",
        architecture: "React.js, Node.js, Express.js, MongoDB, Tailwind CSS, Chart.js",
        contribution: "Implemented OTP authentication verification, full CRUD blog pipeline, interactive social engagement features, and Chart.js analytics.",
        result: "Deployed production blog web application with OTP authentication and analytics.",
        techStack: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Tailwind CSS",
            "Chart.js"
        ],
        imagePath: "/images/project_blog_otp.jpg",
        liveUrl: "https://webtechversion2.web.app/",
        githubUrl: "https://github.com",
        metrics: "Secure OTP Login/Signup & Blog Engagement Analytics",
        architectureHighlights: [
            "Secure OTP Verification for Login & Signup",
            "Full CRUD Operations with Markdown Support",
            "Interactive Like, Comment, and Save Systems",
            "Chart.js Visual Engagement Analytics"
        ]
    }
];
const SYSTEM_BLUEPRINT_NODES = [
    {
        id: "client-layer",
        name: "01. CLIENT TIER",
        type: "Frontend / Presentation",
        protocol: "HTTPS / WSS",
        iconName: "Monitor",
        tech: "Next.js 14/15 / React.js / TypeScript / Tailwind CSS",
        role: "Fast, responsive client interface with state handling, server rendering, and real-time live displays.",
        latency: "< 30ms (Edge)",
        details: [
            "React component hierarchy with TypeScript type safety",
            "Optimistic UI updates and responsive Tailwind layouts",
            "Real-time WebSocket event listeners for streaming"
        ]
    },
    {
        id: "api-cluster",
        name: "02. API & SERVER LOGIC",
        type: "Application Server",
        protocol: "REST / JSON",
        iconName: "Server",
        tech: "Node.js / Express.js / TypeScript",
        role: "RESTful API endpoints handling JWT authentication, RBAC authorization, and Zod schema validations.",
        latency: "< 45ms (Execution)",
        details: [
            "JWT authentication & Role-Based Access Control (RBAC)",
            "Zod schema validation before database execution",
            "Modular controller-service-route architecture"
        ]
    },
    {
        id: "socket-engine",
        name: "03. REAL-TIME ENGINE",
        type: "Real-Time Bus",
        protocol: "WebSockets / Socket.io",
        iconName: "Radio",
        tech: "Socket.io / WebSockets",
        role: "Bi-directional event engine broadcasting live multi-display video streams, chat messages, and room events.",
        latency: "< 25ms (Live Sync)",
        details: [
            "Live multi-monitor streaming pipeline",
            "Real-time chat and activity event broadcasting",
            "Independent multi-screen video recording support"
        ]
    },
    {
        id: "redis-cache",
        name: "04. IN-MEMORY CACHE",
        type: "Cache & Session",
        protocol: "RESP (TCP)",
        iconName: "Zap",
        tech: "Redis In-Memory Key-Value",
        role: "Sub-millisecond caching for frequent queries, session verification, and Socket.io state synchronization.",
        latency: "< 2ms (RAM)",
        details: [
            "In-memory caching for high-frequency queries",
            "Session verification and rate limit tracking",
            "Fast data synchronization across services"
        ]
    },
    {
        id: "primary-db",
        name: "05. PRIMARY DATABASE",
        type: "Persistent Storage",
        protocol: "Mongo Wire / PostgreSQL",
        iconName: "Database",
        tech: "MongoDB / Mongoose ODM / PostgreSQL / Prisma",
        role: "ACID-compliant document and relational storage with compound indexing and query optimization.",
        latency: "< 10ms (Indexed)",
        details: [
            "Compound indexing on frequently filtered fields",
            "Mongoose schema validation and model relationships",
            "Query optimization for activity logs and user records"
        ]
    },
    {
        id: "cloud-storage",
        name: "06. CLOUD & DEVOPS",
        type: "Cloud Infrastructure",
        protocol: "HTTPS / S3 API",
        iconName: "Cloud",
        tech: "AWS S3 / Docker / Vercel / Render / Firebase",
        role: "Cloud asset storage, containerized environments, and automated continuous deployments.",
        latency: "Global Cloud CDN",
        details: [
            "AWS S3 for secure media image and video storage",
            "Docker containerization and Git/GitHub workflows",
            "Vercel and Render for production hosting and deployments"
        ]
    }
];
const DEVELOPER_JOURNEY = [
    {
        id: "step-1",
        code: "PHASE // 01",
        phase: "Certification & Foundations",
        title: "Full Stack Web Development Certification",
        timeline: "2023 — 2024",
        iconName: "Award",
        keyFocus: "Get Familier With Full stack web development Through a 6 months Certification cource",
        skillsAcquired: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB"
        ],
        statusBadge: "COMPLETED"
    },
    {
        id: "step-2",
        code: "PHASE // 02",
        phase: "Academic & Full Stack Mastery",
        title: "BCA at Amity University & MERN Mastery",
        timeline: "2023 — 2026",
        iconName: "GraduationCap",
        keyFocus: "Graduation with BCA Degree and also Full Stack Web Development mastery. Deep dive into React.js, Node.js, Express, MongoDB, RESTful APIs, and Tailwind CSS.",
        skillsAcquired: [
            "BCA Degree",
            "MERN Stack",
            "RESTful APIs",
            "Tailwind CSS",
            "Data Structures",
            "Database Normalization"
        ],
        statusBadge: "DEGREE (2026)"
    },
    {
        id: "step-3",
        code: "PHASE // 03",
        phase: "Current Production & System Design",
        title: "Advanced System Design & Industry Role",
        timeline: "2026 (Current)",
        iconName: "Briefcase",
        keyFocus: "Actively learning advanced System Design, distributed architectures, Next.js 15, and competitive problem-solving in DSA.and Also Doing a Job as well",
        skillsAcquired: [
            "Live Streaming",
            "WebSockets",
            "Multi-Screen Capture",
            "System Design",
            "Next.js 15",
            "Redis"
        ],
        statusBadge: "ACTIVE PRODUCTION ROLE"
    }
];
const PROJECTS = PROJECT_CASE_FILES.map((p)=>({
        id: p.id,
        title: p.title,
        tagline: p.tagline,
        description: p.problem,
        category: p.category,
        techStack: p.techStack,
        features: p.architectureHighlights,
        liveUrl: p.liveUrl,
        githubUrl: p.githubUrl,
        imagePath: p.imagePath,
        featured: true,
        status: p.status,
        highlights: p.architectureHighlights,
        architectureDetails: p.architecture
    }));
const EXPERIENCES = EMPLOYMENT_RECORDS.map((e)=>({
        id: e.id,
        role: e.role,
        company: e.company,
        companyUrl: "https://optimizeinnovation.com",
        location: e.location,
        period: e.period,
        type: e.type,
        current: e.current,
        highlights: e.responsibilities,
        techStack: e.techUsed,
        metrics: e.keyHighlight
    }));
const STATS = [
    {
        label: "Production Experience",
        value: "1",
        unit: "Years"
    },
    {
        label: "User Engagement Uplift",
        value: "25%",
        unit: "Boost"
    },
    {
        label: "Primary Stack",
        value: "MERN",
        unit: "Stack"
    },
    {
        label: "Amity University",
        value: "BCA",
        unit: "2026"
    }
];
const SKILL_CATEGORIES = SKILL_INVENTORY.map((c)=>({
        title: c.name,
        skills: c.skills.map((s)=>({
                name: s.name,
                level: 90,
                highlight: s.highlight
            }))
    }));
const ARCHITECTURE_PRINCIPLES = [
    {
        title: "Clean APIs & Schema Validation",
        description: "RESTful architecture with JWT authentication, RBAC authorization, and Zod validation.",
        icon: "Layers"
    },
    {
        title: "Real-Time Streaming & WebSockets",
        description: "Low-latency Socket.io pipelines for live multi-screen streaming and recording.",
        icon: "Radio"
    },
    {
        title: "Optimized Persistence & Caching",
        description: "MongoDB compound indexing, Redis caching, and AWS S3 cloud media storage.",
        icon: "Database"
    }
];
}),
];

//# sourceMappingURL=src_0g0bruk._.js.map