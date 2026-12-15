// The published site resolves Markdown links from the documentation root.
const root = document.querySelector('meta[name="docfx:rel"]').content;
document.querySelector('.navbar-brand').href = root + 'docs/index.html';
for (const link of document.querySelectorAll('article a[href^="/"]')) {
    const path = link.getAttribute('href');
    if (/^\/(?!\/)[^?#]+\.md(?=[?#]|$)/i.test(path)) {
        link.href = root + 'docs' + path.replace(/\.md(?=[?#]|$)/i, '.html');
    }
}

for (const code of document.querySelectorAll('pre > code')) {
    const language = code.className.match(/\blang(?:uage)?-([\w-]+)/)?.[1];
    if (language) {
        code.parentElement.dataset.language = language === 'csharp' ? 'C#' : language;
    }
}

export default {
    defaultTheme: 'dark',
    configureHljs(hljs) {
        hljs.registerLanguage('slang', () => ({
            keywords: {
                keyword: 'import module struct interface extension public private static const uniform in out inout ' +
                    'return if else for while break continue switch case default discard let var this',
                type: 'void bool int uint half float double int2 int3 int4 uint2 uint3 uint4 float2 float3 float4 ' +
                    'float3x3 float4x4 Texture2D TextureCube RWTexture2D SamplerState StructuredBuffer RWStructuredBuffer',
                literal: 'true false'
            },
            contains: [hljs.C_LINE_COMMENT_MODE, hljs.C_BLOCK_COMMENT_MODE, hljs.QUOTE_STRING_MODE, hljs.C_NUMBER_MODE]
        }));
    }
};
