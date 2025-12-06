
import { useEffect, useState,useRef } from "react";

export default function App() {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const loadingRef = useRef(null)
  const[initialCall , setInitialCall] = useState(true)

  const fetchImages = async () => {
    const response = await fetch(
      `https://api.unsplash.com/photos?page=${page}&per_page=10&client_id=F6dZfT-8kzGl4El9a-JCRrK2kRF44C8vS-b96t9YLOo`
    );
    const data = await response.json();
    setInitialCall(false)
    setImages([...images, ...data]);
  };

  useEffect(() => {
    fetchImages();
  }, [page]);

  useEffect(()=>{
 if(!loadingRef.current){
        return
      }
      const loading = loadingRef.current
    const loadingObserver = new IntersectionObserver(([entry])=>{
     if(entry.isIntersecting && !initialCall){
      setPage((prev)=>prev+1)
     }
    },{thresold:1})
 loadingObserver.observe(loading)
 return ()=>{
  if(loading){
    loadingObserver.unobserve(loading)
  }
 }
  },[images])

  return (
    <div className="App">
      <p>This is Infinite Scrolling with intersection Observer</p>
      {images.map((image, index) => {
        return (
          <div key={index}>
            <img
              src={image.urls.regular}
              alt={image.alt_description}
              style={{ width: "100%", marginBottom: "16px" }}
            />
            
          </div>
        );
      })}
      <div ref={loadingRef}>
       <p>Loading .....</p> 
      </div>
    </div>
  );
}

