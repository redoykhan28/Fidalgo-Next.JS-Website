import Image from "next/image";
import Link from "next/link";

const SingleProduct = async ({params})=>{

    const {slug} = params;

    const res= await fetch(`http://localhost:3000/api/products/${slug}`,{ cache: "no-store" })
    const data= await res.json();

    // Fetching list 

    const list= await fetch ("http://localhost:3000/api/products", { cache: "no-store" });
    const products = await list.json();


    return(
        <>
        <div className="w-[70%] mx-auto flex justify-center align-top gap-20 py-16 px-20">

            <Image className=" border-1 border-[#8D7356] w-full h-full"
            src={data.image}
            width={800}
            height={800}
            alt="feature image"
            />
            <div>
                <h2 className="text-lg font-bold text-[#d5d8ce] uppercase">{data.title}</h2>
                <p className="text-sm my-2 text-[#d5d8ce]">${data.price.toFixed(2)}</p>
                <div class="flex items-center space-x-2">
  
                <div class="flex">
                
                    <svg class="w-4 h-4 text-[#8D7356]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.947a1 1 0 0 0 .95.69h4.154c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 0 0-.364 1.118l1.287 3.946c.3.921-.755 1.688-1.54 1.118l-3.365-2.444a1 1 0 0 0-1.175 0L5.35 14.936c-.784.57-1.838-.197-1.539-1.118l1.287-3.946a1 1 0 0 0-.364-1.118L1.37 9.374c-.784-.57-.38-1.81.588-1.81h4.154a1 1 0 0 0 .95-.69l1.286-3.947z"/></svg>
                    <svg class="w-4 h-4 text-[#8D7356]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.947a1 1 0 0 0 .95.69h4.154c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 0 0-.364 1.118l1.287 3.946c.3.921-.755 1.688-1.54 1.118l-3.365-2.444a1 1 0 0 0-1.175 0L5.35 14.936c-.784.57-1.838-.197-1.539-1.118l1.287-3.946a1 1 0 0 0-.364-1.118L1.37 9.374c-.784-.57-.38-1.81.588-1.81h4.154a1 1 0 0 0 .95-.69l1.286-3.947z"/></svg>
                    <svg class="w-4 h-4 text-[#8D7356]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.947a1 1 0 0 0 .95.69h4.154c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 0 0-.364 1.118l1.287 3.946c.3.921-.755 1.688-1.54 1.118l-3.365-2.444a1 1 0 0 0-1.175 0L5.35 14.936c-.784.57-1.838-.197-1.539-1.118l1.287-3.946a1 1 0 0 0-.364-1.118L1.37 9.374c-.784-.57-.38-1.81.588-1.81h4.154a1 1 0 0 0 .95-.69l1.286-3.947z"/></svg>
                
                    <svg class="w-4 h-4 text-[#8D7356]" fill="currentColor" viewBox="0 0 20 20"><defs><linearGradient id="half"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="transparent"/></linearGradient></defs><path fill="url(#half)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.947a1 1 0 0 0 .95.69h4.154c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 0 0-.364 1.118l1.287 3.946c.3.921-.755 1.688-1.54 1.118l-3.365-2.444a1 1 0 0 0-1.175 0L5.35 14.936c-.784.57-1.838-.197-1.539-1.118l1.287-3.946a1 1 0 0 0-.364-1.118L1.37 9.374c-.784-.57-.38-1.81.588-1.81h4.154a1 1 0 0 0 .95-.69l1.286-3.947z"/></svg>
                    </div>

                
                <span class="text-sm text-[#d5d8ce]">(1 customer review)</span>
                </div>

                <p className="text-sm text-gray-300 mb-12 pt-8 text-start">{data.description}</p>

                <Link href={`#`} className="text-[15px] text-[#d5d8ce] uppercase py-3 px-5 border-1 border-[#8D7356]">Add to Cart</Link>


            </div>

        </div>

        <div>
             <h1>
                 <h1 className="text-3xl font-light text-center pt-20 pb-12 text-white uppercase">Related Items</h1>
            </h1>

            <div className="grid grid-cols-4 px-2">
        {products.map((product) => (
          <div key={product.id} className="p-5 text-center border-1 border-[#8D7356]">
            <div className="flex justify-between align-middle">
              <div className="text-left">
                <h2 className="text-lg font-bold text-[#d5d8ce] uppercase">{product.title}</h2>
                <Link href={`Products/${product.id}`} className="text-[12px] text-[#d5d8ce] uppercase pb-0.5 border-b-1 border-[#8D7356]">Add to Cart</Link>
              </div>
              <p className="text-sm my-2 text-[#d5d8ce]">${product.price.toFixed(2)}</p>
            </div>
            <Image
              src={product.image}
              alt={product.title}
              width={400}
              height={400}
              className="mx-auto mb-4"
            />
            <p className="text-sm text-gray-300 mb-3 text-start">{product.description}</p>
          </div>
        ))}
      </div>
        </div>
        </>
    )

}


export default SingleProduct;