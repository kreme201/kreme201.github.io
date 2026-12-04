import type { Handle } from "@sveltejs/kit";
import { langFromPath } from "$lib/i18n";

// 빌드(prerender) 시 app.html 의 %lang% 을 페이지 언어로 바꿔 <html lang> 을 맞춘다
export const handle: Handle = ({ event, resolve }) =>
    resolve(event, {
        transformPageChunk: ({ html }) => html.replace("%lang%", langFromPath(event.url.pathname)),
    });
