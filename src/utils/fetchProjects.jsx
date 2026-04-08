import { createClient } from "contentful";
import { useEffect, useState } from "react";

const client = createClient({
  space: import.meta.env.VITE_SPACE_ID,
  // environment: "<environment_id>", // defaults to 'master' if not set
  accessToken: import.meta.env.VITE_CMS_API_KEY,
});

// title, url, id and image

export const useFetchProjects = () => {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);

  const getData = async () => {
    try {
      const { items } = await client.getEntries({ content_type: "projects" });

      if (items.length === 0) {
        setProjects([]);
        return;
      }

      const parsedProjects = items.map((item) => {
        return {
          id: item.sys.id,
          title: item.fields.title,
          url: item.fields.url,
          image: item.fields.image.fields.file.url,
        };
      });

      setProjects(parsedProjects);
    } catch (error) {
      console.log(error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return { loading, projects };
};
