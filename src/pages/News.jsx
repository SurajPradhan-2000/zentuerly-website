export default function News(){
return (
<section className='max-w-6xl mx-auto px-6 py-12 text-gray-200'>
<h1 className='text-3xl font-bold mb-4'>News</h1>
<p className='text-gray-300 mb-4'>Press-style updates: major tie-ups, new product launches, awards, funding, policy updates.</p>
<div className='space-y-4'>
<article className='p-4 bg-[#071a21] rounded border border-[#0d2d33]'>
<h3 className='font-semibold'>Sample News Item</h3>
<p className='text-gray-400 text-sm mt-2'>Short description of the news item.</p>
</article>
</div>
</section>
)
}