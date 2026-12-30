import type { Lang } from "$lib/i18n";
import { ui } from "$lib/i18n";
import type { ProjectDocMeta } from "$lib/project-doc";

export const fileBaseRouterMeta: ProjectDocMeta = {
    name: "File Based Router",
    date: "2024.02",
    stack: "PHP 8.3, Composer, PSR-7, PSR-11",
    path: "/projects/file-base-router",
    links: [
        { label: ui.githubRepo, href: "https://github.com/kreme201/file-base-router" },
    ],
    title: {
        ko: "File Based Router · kreme201",
        en: "File Based Router · kreme201",
    },
    description: {
        ko: "pages 폴더의 파일 구조를 그대로 URL로 매핑하는 PHP 8.3 라우팅 라이브러리. 동적 경로, PHPDoc 변수 주입, PSR-7/PSR-11을 지원합니다.",
        en: "A PHP 8.3 routing library that maps a pages directory straight to URLs, supporting dynamic segments, PHPDoc dependency injection, and PSR-7/PSR-11.",
    },
    placeholder: {
        ko: "'/'를 입력해 블록을 삽입하거나 내용을 작성해 보세요...",
        en: "Type '/' for commands or start writing...",
    },
};

export const fileBaseRouterContent: Record<Lang, string> = {
    ko: `\`pages\` 폴더의 파일 구조를 그대로 URL로 매핑하는 **PHP 8.3 기반 파일 라우팅 라이브러리**입니다. 별도의 라우트 설정 파일 없이 디렉터리와 파일 이름만으로 정적·동적 경로를 구성할 수 있습니다.

> PSR-11 의존성 주입 컨테이너와 PSR-7 요청·응답 처리를 함께 내장해, 가벼운 PHP 템플릿 프로젝트부터 JSON API까지 표준 인터페이스로 일관되게 다룰 수 있습니다.

## 주요 특징

- **파일 기반 동적 라우팅**: \`[id]\`로 단일 세그먼트를, \`[...slug]\`로 모든 하위 경로를 캡처합니다.
- **PHPDoc 기반 변수 주입**: 템플릿 첫 docblock의 \`@var\` 태그를 읽어 라우트 파라미터(자동 형변환), 컨테이너 서비스, PSR-7 요청 객체를 자동 주입합니다. 라우트 파라미터는 더 이상 \`$_GET\`에 기록하지 않습니다.
- **PSR-11 컨테이너 내장**: \`bind\`, \`singleton\`, 자동 생성자 주입, 순환 의존성 감지를 지원하는 내장 \`Container\`를 제공하며 \`setContainer()\`로 다른 PSR-11 구현체로 교체할 수 있습니다.
- **PSR-7 요청·응답 처리**: \`ServerRequest\`, \`Response\`, \`ResponseEmitter\` 등 \`psr/http-message 2.0\` 구현체를 내장합니다. 폼·JSON 파싱, 파일 업로드, \`Response::json()\` / \`Response::redirect()\` 반환, 그리고 HTML까지 응답 객체로 통합하는 \`Router::respond()\`를 지원합니다.
- **한글(비영어) 경로 및 보안**: 요청 경로를 퍼센트 디코딩해 한글 파일명·파라미터 이름을 지원합니다. \`.\` 또는 \`__\`로 시작하는 세그먼트(\`..\` 포함), \`/\`·\`\\\`·NUL, 잘못된 UTF-8 경로는 차단합니다.
- **안전한 예외 처리**: 매칭 실패 시 \`RouteNotFoundException\`을 던지며, 템플릿 실행 중 예외가 발생하면 그때까지의 출력을 버린 뒤 예외를 다시 던져 \`catch\` 블록에서 깔끔한 에러 페이지를 렌더링할 수 있습니다.

## 라우팅 규칙

\`\`\`text
/                   → pages/index.php
/board              → pages/board/index.php
/board/123          → pages/board/[id].php        ($id = '123')
/test/slug/example  → pages/test/[...slug].php    ($slug = 'slug/example')
/게시판/첫번째%20글  → pages/게시판/[글번호].php    ($글번호 = '첫번째 글')
\`\`\`

## 빠른 시작

### 설치

\`\`\`bash
composer require kreme201/file-base-router
\`\`\`

### 진입점 (\`public/index.php\`)

\`\`\`php
<?php
require '/path/to/vendor/autoload.php';

use Kreme201\\FileBaseRouter\\Exception\\RouteNotFoundException;
use Kreme201\\FileBaseRouter\\Http\\Response;
use Kreme201\\FileBaseRouter\\Http\\ResponseEmitter;
use Kreme201\\FileBaseRouter\\Router;

$router = new Router(dirname(__DIR__) . '/pages');
$container = $router->getContainer();
$container->bind(App\\BoardRepository::class, App\\DbBoardRepository::class);

$emitter = new ResponseEmitter();

try {
    $response = $router->respond(); // ServerRequest::fromGlobals()
} catch (RouteNotFoundException $e) {
    $response = Response::html('<h1>Not Found</h1>', 404);
} catch (Throwable $e) {
    $response = Response::html('<h1>Server Error</h1>', 500);
}

$emitter->emit($response);
\`\`\`

### PHPDoc 변수 주입 (\`pages/board/[id].php\`)

\`\`\`php
<?php
use App\\BoardRepository;

/**
 * @var int $id                 라우트 파라미터 (int로 자동 변환)
 * @var BoardRepository $repo   PSR-11 컨테이너에서 주입
 * @var ?string $q              찾을 수 없으면 null
 */

$post = $repo->find($id);
?>
<h1><?= $post->title ?></h1>
\`\`\`

### PSR-7 JSON 응답 반환 (\`pages/api/board/[id].php\`)

\`\`\`php
<?php
use App\\BoardRepository;
use Kreme201\\FileBaseRouter\\Http\\Response;

/**
 * @var int $id
 * @var BoardRepository $repo
 */

$post = $repo->find($id);

if ($post === null) {
    return Response::json(['error' => '게시글이 없습니다.'], 404);
}

return Response::json(['id' => $id, 'title' => $post->title]);
\`\`\`

---

## 로컬 예제 실행

저장소의 \`playground\` 디렉터리에 한글 경로, 라우트 파라미터, 컨테이너 주입, 폼·파일 업로드, JSON API와 리다이렉트 예제가 포함되어 있습니다.

\`\`\`bash
composer install
composer serve    # http://localhost:8000
\`\`\`
`,
    en: `A **PHP 8.3 file-based routing library** that maps the file structure of a \`pages\` directory straight to URLs. Define static and dynamic routes using folders and filenames alone—no separate route table required.

> Ships with a built-in PSR-11 dependency injection container and PSR-7 request/response stack, giving everything from simple PHP templates to JSON APIs a clean, standards-based foundation.

## Key Features

- **File-Based Dynamic Routing**: Capture single dynamic segments with \`[id]\` and catch-all sub-paths with \`[...slug]\`.
- **PHPDoc Variable Injection**: \`Renderer\` reads \`@var\` tags from a template's first docblock to inject typed route parameters (automatically cast to \`string\`, \`int\`, \`float\`, \`bool\`, or \`array\`), container services, and PSR-7 requests—without mutating \`$_GET\`.
- **Built-in PSR-11 Container**: Includes a \`Container\` with \`bind\`, \`singleton\`, autowiring, and circular dependency detection, or swap in any PSR-11 implementation via \`setContainer()\`.
- **PSR-7 Request & Response Stack**: Built-in \`psr/http-message 2.0\` implementations (\`ServerRequest\`, \`Response\`, \`ResponseEmitter\`) handle forms, JSON bodies, file uploads, \`Response::json()\` / \`Response::redirect()\`, and unified HTML responses via \`Router::respond()\`.
- **Non-ASCII Paths & Path Safety**: Percent-decodes request paths so filenames and parameter names work in any language, while rejecting segments starting with \`.\` or \`__\` (including \`..\`), \`/\`, \`\\\`, NUL bytes, or invalid UTF-8.
- **Clean Exception Handling**: Throws \`RouteNotFoundException\` on unmatched routes and discards partial template output before rethrowing exceptions so \`catch\` blocks can render clean error pages.

## Routing Rules

\`\`\`text
/                   → pages/index.php
/board              → pages/board/index.php
/board/123          → pages/board/[id].php        ($id = '123')
/test/slug/example  → pages/test/[...slug].php    ($slug = 'slug/example')
/게시판/첫번째%20글  → pages/게시판/[글번호].php    ($글번호 = '첫번째 글')
\`\`\`

## Quick Start

### Install

\`\`\`bash
composer require kreme201/file-base-router
\`\`\`

### Entry Point (\`public/index.php\`)

\`\`\`php
<?php
require '/path/to/vendor/autoload.php';

use Kreme201\\FileBaseRouter\\Exception\\RouteNotFoundException;
use Kreme201\\FileBaseRouter\\Http\\Response;
use Kreme201\\FileBaseRouter\\Http\\ResponseEmitter;
use Kreme201\\FileBaseRouter\\Router;

$router = new Router(dirname(__DIR__) . '/pages');
$container = $router->getContainer();
$container->bind(App\\BoardRepository::class, App\\DbBoardRepository::class);

$emitter = new ResponseEmitter();

try {
    $response = $router->respond(); // ServerRequest::fromGlobals()
} catch (RouteNotFoundException $e) {
    $response = Response::html('<h1>Not Found</h1>', 404);
} catch (Throwable $e) {
    $response = Response::html('<h1>Server Error</h1>', 500);
}

$emitter->emit($response);
\`\`\`

### PHPDoc Injection (\`pages/board/[id].php\`)

\`\`\`php
<?php
use App\\BoardRepository;

/**
 * @var int $id                 route parameter, cast to int
 * @var BoardRepository $repo   resolved from the PSR-11 container
 * @var ?string $q              null when not resolvable
 */

$post = $repo->find($id);
?>
<h1><?= $post->title ?></h1>
\`\`\`

### Returning PSR-7 JSON Responses (\`pages/api/board/[id].php\`)

\`\`\`php
<?php
use App\\BoardRepository;
use Kreme201\\FileBaseRouter\\Http\\Response;

/**
 * @var int $id
 * @var BoardRepository $repo
 */

$post = $repo->find($id);

if ($post === null) {
    return Response::json(['error' => 'Not found'], 404);
}

return Response::json(['id' => $id, 'title' => $post->title]);
\`\`\`

---

## Runnable Playground

The repository includes a \`playground\` app demonstrating Korean paths, typed route parameters, container injection, form uploads, JSON endpoints, and redirects.

\`\`\`bash
composer install
composer serve    # http://localhost:8000
\`\`\`
`,
};
