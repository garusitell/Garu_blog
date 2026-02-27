import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './PostDetail.css';

const MOCK_POST_DETAIL = {
    id: 1,
    title: '나만의 블로그 프로젝트 시작하기',
    content: `
# 프로젝트의 시작
개발자라면 누구나 자신만의 공간을 갖고 싶어합니다. 저는 이번에 **Spring Boot**와 **React**를 사용하여 현대적이고 깔끔한 블로그를 직접 만들어보기로 결정했습니다.

## 왜 직접 만드나요?
기존의 블로그 서비스들도 훌륭하지만, 직접 만드는 과정에서 다음과 같은 이점을 얻을 수 있습니다:

### 1. 기술 스택의 이해
전체적인 아키텍처를 설계하며 풀스택 개발 역량을 쌓을 수 있습니다. 예를 들어, Spring Boot에서 간단한 컨트롤러를 작성하는 코드는 다음과 같습니다.

\`\`\`java
@RestController
@RequestMapping("/api/posts")
public class PostController {
    
    @GetMapping
    public List<Post> getAllPosts() {
        return postService.findAll();
    }
    
    @PostMapping
    public Post createPost(@RequestBody PostRequest request) {
        return postService.save(request.toEntity());
    }
}
\`\`\`

### 2. 커스텀 디자인
내가 원하는 UI/UX를 완벽하게 구현할 수 있습니다. React에서는 다음과 같이 깔끔한 컴포넌트를 구성할 수 있죠.

\`\`\`tsx
const PostCard = ({ title, excerpt }: PostCardProps) => {
  return (
    <article className="post-card">
      <h2 className="title">{title}</h2>
      <p className="excerpt">{excerpt}</p>
      <button className="read-more">Read More</button>
    </article>
  );
};
\`\`\`

## 사용된 기술 스택
- **Backend**: Spring Boot 3, Java 17, Spring Data JPA
- **Frontend**: React 18, Vite, TypeScript
- **Styling**: Vanilla CSS (CSS Variables)

> "기록은 기억을 지배합니다."
> 
> 꾸준히 발전해나가는 블로그가 되도록 노력하겠습니다.
  `,
    date: '2024.02.23',
    author: 'iseonbin',
    category: 'Backend',
    tags: ['Spring Boot', 'React', 'Project'],
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60'
};

const PostDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [headings, setHeadings] = useState<{ id: string; text: string; level: number }[]>([]);

    useEffect(() => {
        // Generate TOC from content
        const headingLines = MOCK_POST_DETAIL.content
            .split('\n')
            .filter(line => line.startsWith('#'));

        const parsedHeadings = headingLines.map((line, index) => {
            const level = line.match(/^#+/)?.[0].length || 0;
            const text = line.replace(/^#+\s*/, '');
            const slug = text.toLowerCase().replace(/[^\wㄱ-ㅎㅏ-ㅣ가-힣]+/g, '-');
            return { id: `${slug}-${index}`, text, level };
        });

        setHeadings(parsedHeadings);
    }, []);

    return (
        <div className="post-detail-page">
            <header className="post-header hero-gradient">
                <div className="container">
                    <div className="post-meta-top">
                        <span className="post-category-tag">{MOCK_POST_DETAIL.category}</span>
                        <span className="dot">•</span>
                        <span className="post-date">{MOCK_POST_DETAIL.date}</span>
                    </div>
                    <h1 className="post-detail-title">{MOCK_POST_DETAIL.title}</h1>
                    <div className="post-author-info">
                        <span className="author-name">By {MOCK_POST_DETAIL.author}</span>
                    </div>
                </div>
            </header>

            <div className="container post-layout">
                <article className="post-article">
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            code({ node, inline, className, children, ...props }: any) {
                                const match = /language-(\w+)/.exec(className || '');
                                return !inline && match ? (
                                    <SyntaxHighlighter
                                        style={vscDarkPlus as any}
                                        language={match[1]}
                                        PreTag="div"
                                        {...props}
                                    >
                                        {String(children).replace(/\n$/, '')}
                                    </SyntaxHighlighter>
                                ) : (
                                    <code className={className} {...props}>
                                        {children}
                                    </code>
                                );
                            }
                        }}
                    >
                        {MOCK_POST_DETAIL.content}
                    </ReactMarkdown>

                    <div className="post-tags-bottom">
                        {MOCK_POST_DETAIL.tags.map(tag => (
                            <span key={tag} className="post-tag">#{tag}</span>
                        ))}
                    </div>
                </article>

                <aside className="post-toc">
                    <div className="toc-sticky">
                        <h4 className="toc-title">목차</h4>
                        <ul className="toc-list">
                            {headings.map(heading => (
                                <li key={heading.id} className={`toc-item level-${heading.level}`}>
                                    <a href={`#${heading.id}`}>{heading.text}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default PostDetail;
