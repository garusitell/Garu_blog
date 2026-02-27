import React from 'react';
import './Home.css';

const MOCK_POSTS = [
    {
        id: 1,
        title: '나만의 블로그 프로젝트 시작하기',
        excerpt: 'Spring Boot와 React를 사용하여 개인 개발자용 블로그를 직접 개발하는 과정을 기록합니다.',
        date: '2024.02.23',
        author: 'iseonbin',
        category: 'Backend',
        tags: ['Spring Boot', 'React', 'Project'],
        thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60'
    },
    {
        id: 2,
        title: 'AI를 활용한 코드 리뷰 자동화',
        excerpt: 'LLM을 사용하여 풀 리퀘스트의 코드를 분석하고 개선점을 제안하는 시스템을 구축해 봅니다.',
        date: '2024.02.24',
        author: 'Garu',
        category: 'AI',
        tags: ['AI', 'LLM', 'AutoReview', 'Python'],
        thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=60'
    },
    {
        id: 3,
        title: '고성능 서버 인프라 구축 전략',
        excerpt: '수만 명의 동시 접속자를 처리할 수 있는 탄력적인 서버 아키텍처와 로드 밸런싱 기법을 소개합니다.',
        date: '2024.02.25',
        author: 'iseonbin',
        category: 'Server',
        tags: ['Server', 'Infra', 'Scalability'],
        thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?w=800&auto=format&fit=crop&q=60'
    }
];

const ALL_TAGS = ['Spring Boot', 'React', 'AI', 'LLM', 'Server', 'Infra', 'Python', 'Project', 'Scalability', 'Backend', 'AutoReview'];

const Home: React.FC = () => {
    return (
        <div className="home-page">
            <section className="hero-gradient">
                <div className="container">
                    <h1 className="hero-title">안녕하세요, <br />기술과 성장을 기록하는 블로그입니다.</h1>
                    <p className="hero-subtitle">개발 여정에서의 고민과 해결책을 공유합니다.</p>
                </div>
            </section>

            <section className="posts-section container">
                <div className="home-content">
                    <div className="post-list">
                        {MOCK_POSTS.map(post => (
                            <article key={post.id} className="post-card">
                                <div className="post-card-content">
                                    <div className="post-text">
                                        <div className="post-meta">
                                            <span className="post-date">{post.date}</span>
                                            <span className="dot">•</span>
                                            <span className="post-author">{post.author}</span>
                                        </div>
                                        <h2 className="post-title">
                                            <a href={`/post/${post.id}`}>{post.title}</a>
                                        </h2>
                                        <p className="post-excerpt">{post.excerpt}</p>
                                        <div className="post-footer">
                                            <div className="post-category">
                                                <span>{post.category}</span>
                                            </div>
                                            <div className="post-tags">
                                                {post.tags.slice(0, 3).map(tag => (
                                                    <span key={tag} className="tag-item">#{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    {post.thumbnail && (
                                        <div className="post-thumbnail">
                                            <img src={post.thumbnail} alt={post.title} />
                                        </div>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>

                    <aside className="tag-sidebar">
                        <h3 className="sidebar-title">전체 태그</h3>
                        <div className="tag-cloud">
                            {ALL_TAGS.map(tag => (
                                <a key={tag} href={`/tag/${tag}`} className="cloud-tag">
                                    {tag}
                                </a>
                            ))}
                        </div>
                    </aside>
                </div>
            </section>
        </div>
    );
};

export default Home;
