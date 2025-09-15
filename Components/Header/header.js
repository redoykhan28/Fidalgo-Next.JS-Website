import Link from 'next/link';
import '../Header/header.module.css';

export default function Header(){
return (
   <div>
   <header className="w-[98%] text-white text-sm font-light py-2">
  {/* Top Bar */}
  <div className="flex justify-between items-center px-6 py-2 border-b border-[#bba179]">
    <div>Monday to Saturday from 10am to 7pm</div>
    <div className="flex items-center gap-3">
      <span>On Whatsapp +12 344 0567899</span>
      <span className="text-[#bba179]">♦</span>
      <span>Our Locations: eight avenue 487, NY</span>
    </div>
  </div>

  {/* Main Header */}
  <div className="flex items-center justify-between px-6 py-4">
    {/* Logo */}
    <Link href={'/'}><div className="text-3xl font-serif tracking-widest">FIDALGO</div></Link>

    {/* Navigation */}
    <nav>
      <ul className="flex gap-8 text-xs uppercase tracking-wide font-semibold">
        <li>
          <Link href="/" className="relative after:block after:mt-1 after:h-[1px] after:w-full after:bg-[#bba179]">Home</Link>
        </li>
        <li><Link href="#">About</Link></li>
        <li><Link href="#">Menu</Link></li>
        <li><Link href={"/Products"}>Shop</Link></li>
        <li><Link href="#">Blogs</Link></li>
      </ul>
    </nav>

    {/* Cart */}
    <div className="flex items-center gap-3 text-xs uppercase font-semibold tracking-wide">
      <a href="#">Cart (0)</a>
      <div className="space-y-[6px]">
        <div className="w-6 h-px bg-[#bba179]"></div>
        <div className="w-4 h-px bg-[#bba179] ml-auto"></div>
      </div>
    </div>
  </div>
</header>

   </div>
  );

}

