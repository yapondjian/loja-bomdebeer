import React, { useEffect } from "react";
import axios from 'axios'

import "./global.css";
import { useState } from "react";

interface BlogListProps {
  enableComponent: boolean;
  blockClass: string;
}

const BlogList: StorefrontFunctionComponent<BlogListProps> = ({blockClass, enableComponent = true}: any) => {
  const [posts, setPosts]: any = useState()
  const baseUrl = 'https://blog.bomdebeer.com.br/wp-json/wp/v2'

  useEffect(() => {
    async function getPosts() {
      const response = await axios.get(`${baseUrl}/posts?_embed&per_page=3`)
      const postsJson = await response.data

      postsJson.forEach(async (post: any) => {
        const responseCat = await axios.get(
          `${baseUrl}/categories/${post.categories[0]}`
        )

        post.categoryName = responseCat.data.name
        setPosts(postsJson)
        // if (index == 2) setLoading(true)
      })
    }

    getPosts()
  }, [])


  // const getPost = () => {
  //   axios.get('https://blog.bomdebeer.com.br/wp-json/wp/v2/posts?_embed&per_page=3')
  //   .then((response: any) => {
  //     console.log(response.data, "<<<<<<<<<<<")
  //     setPosts(response.data)})
  //   .catch((err: any) => console.log("err => ", err))
  // }

  // useEffect(() => {
  //   getPost()
  // }, [])

  useEffect(() => {
    console.log("posts => ", posts)
    console.log("post?._embedded['wp:featuredmedia'][0]?.source_url => ", posts?.[0]?.['_embedded']?.['wp:featuredmedia']?.[0]?.['source_url'])
    console.log("post?._embedded['wp:featuredmedia'][0]?.alt_text => ", posts?.[0]?.['_embedded']?.['wp:featuredmedia']?.[0]?.['alt_text'])
    console.log("post?.title => ", posts?.[0]?.['title']?.rendered)
    console.log("post?.excerpt => ", posts?.[0]?.['excerpt']?.rendered)
    // console.log("post?.link => ", posts?.[0]?.['link'])
  }, [posts])


  return enableComponent && (
    <>
      {posts &&
        <div className={blockClass ? `blog-list ${blockClass}` : "blog-list"}>
          <h2 className="blog-list__title">VEJA NO BLOG AS DICAS DOS MESTRES CERVEJEIROS</h2>
          <div className="blog-list__content">
            {posts && posts.map((post: any) => (
              <div className="blog-list__item item">
                <img src={post?.['_embedded']?.['wp:featuredmedia']?.[0]?.['source_url']} alt={post?.['_embedded']?.['wp:featuredmedia']?.[0]?.['alt_text']} className="item__image" />
                <h3 className="item__title">{post?.['title'].rendered}</h3>
                <div className="item__description" dangerouslySetInnerHTML={{__html: post?.['excerpt']?.rendered}}></div>
                <a href={post?.['link']} className="item__link">Ver Mais</a>
              </div>
            ))}

            {/* <div className="blog-list__item item">
              <img src="/arquivos/blog-image-2.png" alt="Imagem do post do blog" className="item__image" />
              <h3 className="item__title">Harmonização de cervejas para iniciantes: saiba como começar</h3>
              <p className="item__description">A harmonização de cervejas é uma prática que consegue elevar os sabores da bebida…</p>
              <a href="/" className="item__link">Ver Mais</a>
            </div>
            <div className="blog-list__item item">
              <img src="/arquivos/blog-image-3.png" alt="Imagem do post do blog" className="item__image" />
              <h3 className="item__title">Descubra 7 kits de cervejas especiais para dar de presente!</h3>
              <p className="item__description">A hora de comprar presentes pode levantar muitas dúvidas sobre o que escolher…</p>
              <a href="/" className="item__link">Ver Mais</a>
            </div> */}
          </div>
        </div>
      }
    </>
  );
};

BlogList.schema = {
  title: 'Blog List',
  type: 'object',
  properties: {
    enableComponent: {
      title: "Hide/Show Component",
      type: 'boolean',
      description: 'hide/show (esconder e mostrar)',
      default: true
    }
  }
}

export default BlogList
