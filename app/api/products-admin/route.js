import { NextResponse } from 'next/server';

// 1. Had l-GET ghir bach ila fte7ti l-lien f Chrome ma y3tikch 404
export async function GET(request) {
  return NextResponse.json({
    status: 'ok',
    message: 'Products Admin API is working! Ready for POST requests from n8n.'
  });
}

// 2. Had l-POST hwa li kay-sift lih n8n l-product data
export async function POST(request) {
  try {
    const productData = await request.json();
    console.log('Received new product from n8n:', productData.title);

    // HNA: Ila 3ndek Database (Prisma, MongoDB, Supabase...), kat-sauvegardi productData hna.
    // Example: await db.product.create({ data: productData });

    return NextResponse.json({
      success: true,
      message: 'Product received and processed successfully',
      productId: productData.id || productData.slug
    }, { status: 200 });

  } catch (error) {
    console.error('Error processing product:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Internal Server Error'
    }, { status: 500 });
  }
}
