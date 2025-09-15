import Image from "next/image";
import Link from "next/link";

const ProductArchive = async()=>{

    const res= await fetch ("http://localhost:3000/api/products", { cache: "no-store" });
    const products = await res.json();
    console.log(products)


    return(

        <>
        <div className="text-center">

            <h1>
                 <h1 className="text-3xl font-light text-center pt-10 pb-12 text-white uppercase">menu</h1>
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


export default ProductArchive;