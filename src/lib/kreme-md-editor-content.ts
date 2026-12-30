import type { Lang } from "$lib/i18n";
import { ui } from "$lib/i18n";
import type { ProjectDocMeta } from "$lib/project-doc";

export const kremeMdEditorMeta: ProjectDocMeta = {
    name: "kreme-md-editor",
    date: "2026.12",
    stack: "TypeScript, Tiptap, Web Components, React, Vue, Svelte",
    path: "/projects/kreme-md-editor",
    links: [
        { label: ui.githubRepo, href: "https://github.com/kreme201/kreme-md-editor" },
        { label: ui.npmPackage, href: "https://www.npmjs.com/package/kreme-md-editor" },
    ],
    title: {
        ko: "kreme-md-editor · kreme201",
        en: "kreme-md-editor · kreme201",
    },
    description: {
        ko: "Tiptap 기반의 노션 스타일 Markdown 에디터. 본문 자체를 kreme-md-editor로 직접 편집하며 체험할 수 있습니다.",
        en: "A Notion-style Markdown editor built on Tiptap. Edit this page live with kreme-md-editor.",
    },
    placeholder: {
        ko: "'/'를 입력해 블록을 삽입하거나 내용을 작성해 보세요...",
        en: "Type '/' for commands or start writing...",
    },
};

export const kremeMdEditorContent: Record<Lang, string> = {
    ko: `**노션(Notion) 스타일**의 편집 경험과 **모든 프론트엔드 프레임워크와의 높은 연동성**을 목표로 만든 Markdown 에디터입니다.

> 지금 보고 계신 이 글 자체가 \`kreme-md-editor\` 인스턴스로 렌더링되어 있습니다. 문장을 클릭해 직접 수정하거나, 새 줄에서 \`/\`를 입력하고 텍스트를 드래그해 보세요.

## 주요 특징

- **슬래시 커맨드 (\`/\`)**: 빈 줄에서 \`/\`를 입력해 제목, 할 일 목록, 글머리·번호 목록, 인용구, 코드 블록, 구분선, 이미지를 빠르게 삽입할 수 있습니다. (한국어·영어 검색 지원)
- **플로팅 툴바 (Bubble Menu)**: 텍스트를 선택하면 블록 변환, **굵게**, *기울임*, ==하이라이트==, \`인라인 코드\`, 링크 편집 메뉴가 나타납니다.
- **이미지 등록**: \`/image\` 팝오버, 드래그 앤 드롭, 클립보드 붙여넣기(\`⌘V\`)를 지원합니다. 기본으로 Data URL(base64)이 삽입되며 \`onImageUpload\` 콜백으로 AJAX 업로드를 연동할 수 있습니다.
- **프레임워크 비종속 설계**: Tiptap / ProseMirror 기반 코어를 중심으로 단일 패키지의 Subpath Exports로 여러 환경의 어댑터를 제공합니다.

## 지원 어댑터

- \`kreme-md-editor\` — Vanilla TypeScript / JavaScript 코어
- \`kreme-md-editor/web-component\` — Shadow DOM 기반 \`<kreme-md-editor>\` 커스텀 엘리먼트
- \`kreme-md-editor/react\` — React 18/19 컴포넌트 및 \`useKremeEditor\` 훅
- \`kreme-md-editor/vue\` — Vue 3 컴포넌트 (\`v-model\` 지원)
- \`kreme-md-editor/svelte\` — Svelte 4/5 Action (\`use:kremeEditor\`) 및 컴포넌트

## 빠른 시작

\`\`\`bash
npm install kreme-md-editor
\`\`\`

\`\`\`svelte
<script lang="ts">
  import { kremeEditor } from 'kreme-md-editor/svelte';
  import 'kreme-md-editor/styles.css';

  let markdown = '# Hello kreme-md-editor';
</script>

<div use:kremeEditor={{ value: markdown, onChange: (next) => (markdown = next) }} />
\`\`\`

---

## 직접 체험해 보세요

- [x] 이 페이지를 열어 \`kreme-md-editor\`로 렌더링된 본문 확인하기
- [ ] 이 문장의 일부를 드래그해서 플로팅 툴바(굵게·하이라이트·링크) 써 보기
- [ ] 아래 빈 줄에서 \`/\`를 입력해 슬래시 커맨드 메뉴 열어 보기
- [ ] 상단의 **Markdown 보기** 버튼으로 수정한 내용의 Markdown 출력 확인하기
`,
    en: `A **Notion-style** Markdown editor built for **seamless integration across every frontend framework**.

> This page itself is rendered live inside a \`kreme-md-editor\` instance. Click anywhere to edit, type \`/\` on a new line, or select text to try the floating toolbar.

## Key Features

- **Slash Commands (\`/\`)**: Type \`/\` on an empty line to insert headings, to-do lists, bullet or numbered lists, blockquotes, code blocks, dividers, and images. (Supports English and Korean search.)
- **Floating Toolbar (Bubble Menu)**: Select text to convert blocks or apply **bold**, *italic*, ==highlight==, \`inline code\`, and links.
- **Image Uploads**: Supports the \`/image\` popover, drag-and-drop, and clipboard paste (\`⌘V\`). Embeds base64 Data URLs by default, or plugs into your backend via \`onImageUpload\`.
- **Framework-Agnostic Architecture**: Built on a Tiptap / ProseMirror core, shipping multiple framework adapters as subpath exports in one package.

## Included Adapters

- \`kreme-md-editor\` — Vanilla TypeScript / JavaScript core
- \`kreme-md-editor/web-component\` — Shadow DOM \`<kreme-md-editor>\` custom element
- \`kreme-md-editor/react\` — React 18/19 component and \`useKremeEditor\` hook
- \`kreme-md-editor/vue\` — Vue 3 component with \`v-model\`
- \`kreme-md-editor/svelte\` — Svelte 4/5 Action (\`use:kremeEditor\`) and component

## Quick Start

\`\`\`bash
npm install kreme-md-editor
\`\`\`

\`\`\`svelte
<script lang="ts">
  import { kremeEditor } from 'kreme-md-editor/svelte';
  import 'kreme-md-editor/styles.css';

  let markdown = '# Hello kreme-md-editor';
</script>

<div use:kremeEditor={{ value: markdown, onChange: (next) => (markdown = next) }} />
\`\`\`

---

## Try It Right Here

- [x] Open this page rendered live with \`kreme-md-editor\`
- [ ] Select a few words to open the floating bubble menu (bold, highlight, link)
- [ ] Press Enter and type \`/\` to browse slash commands
- [ ] Click **View Markdown** above to inspect the live Markdown output of your edits
`,
};
