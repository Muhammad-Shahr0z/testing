import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog', '995'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/archive',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/archive', 'd90'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/authors',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/authors', 'e8e'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/authors/all-sebastien-lorber-articles', 'b40'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/authors/yangshun',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/authors/yangshun', 'b31'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/first-blog-post',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/first-blog-post', '1cf'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/long-blog-post',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/long-blog-post', '655'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/mdx-blog-post',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/mdx-blog-post', 'd1a'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags', '88e'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags/docusaurus',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags/docusaurus', '4b2'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags/facebook',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags/facebook', 'b9b'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags/hello',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags/hello', '8b9'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags/hola',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/tags/hola', '699'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/blog/welcome',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/blog/welcome', '8dd'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/markdown-page',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/markdown-page', '986'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/search',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/search', 'c59'),
    exact: true
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs', '9a4'),
    routes: [
      {
        path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs',
        component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs', 'd96'),
        routes: [
          {
            path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs',
            component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs', '21c'),
            routes: [
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/category/tutorial---basics',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/category/tutorial---basics', 'f4c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/category/tutorial---extras',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/category/tutorial---extras', 'c9f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/humanoid-robotics',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/humanoid-robotics', '0e8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/intro',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/intro', '1db'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/congratulations',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/congratulations', '749'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/create-a-blog-post',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/create-a-blog-post', '4f2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/create-a-document',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/create-a-document', 'd7e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/create-a-page',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/create-a-page', '7c6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/deploy-your-site',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/deploy-your-site', '48e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/markdown-features',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-basics/markdown-features', 'c28'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-extras/manage-docs-versions', 'af9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/docs/tutorial-extras/translate-your-site', '73d'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/Hackathon-2025-Robotics-ai-Book1/ur/',
    component: ComponentCreator('/Hackathon-2025-Robotics-ai-Book1/ur/', 'aa4'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
