import type { Product, Review } from './types'

// Helper to convert Google Drive links to direct image URLs
export const getImageUrl = (imageField: string) => {
  if (imageField.includes('drive.google.com')) {
    const fileId = imageField.match(/\/d\/(.*?)\//)?.[1] ||
      imageField.match(/id=(.*?)(&|$)/)?.[1]
    return `https://drive.google.com/uc?export=view&id=${fileId}`
  }

  if (imageField.includes('1drv.ms')) {
    return imageField
  }

  if (imageField.startsWith('/images/')) {
    return imageField
  }

  if (imageField.includes('IMG_') || imageField.includes('.jpg')) {
    return `/products/${imageField.replace('/products/', '')}`
  }

  return '/placeholder-product.jpg'
}

export const products: Product[] = [
  {
    "id": "DO-001-1001-01",
    "name": "Mastani",
    "category": "Khussa",
    "description": "Mastani is full of intricate design handmade by skilled craftsmen. Made of Premium artificial leather and adorned with embroidery and tilla to reflect the rich culture of Sub Continent Heritage .",
    "price": 1299,
    "images": [
      "/products/IMG_20240331_131114.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 3,
        "available": true
      },
      {
        "size": 37,
        "stock": 2,
        "available": true
      },
      {
        "size": 38,
        "stock": 3,
        "available": true
      },
      {
        "size": 39,
        "stock": 1,
        "available": true
      },
      {
        "size": 40,
        "stock": 2,
        "available": true
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 11,
    "features": [
      "Upper: Embroidery",
      "Inner: Extra padded sole",
      "Sole: Non-Slip",
      "Best for Formal and Casual wear"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "mastani",
    "sku": "DO-001-1001-01",
    "rating": 4.752227431374976,
    "reviewCount": 37,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1002-01",
    "name": "Shehnai",
    "category": "Khussa",
    "description": "Shehnai is full of intricate design handmade by skilled craftsmen. Made of Premium artificial leather and adorned with embroidery/tilla/mirrors to reflect the rich culture of Sub Continent Heritage .",
    "price": 1299,
    "images": [
      "/products/IMG_20240331_131159.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 2,
        "available": true
      },
      {
        "size": 37,
        "stock": 1,
        "available": true
      },
      {
        "size": 38,
        "stock": 4,
        "available": true
      },
      {
        "size": 39,
        "stock": 2,
        "available": true
      },
      {
        "size": 40,
        "stock": 2,
        "available": true
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 11,
    "features": [
      "Upper: Embroidery",
      "Inner: Extra padded sole",
      "Sole: Non-Slip",
      "Best for Formal and Casual wear"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "shehnai",
    "sku": "DO-001-1002-01",
    "rating": 4.553258548402224,
    "reviewCount": 25,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1003-02",
    "name": "Leela",
    "category": "Khussa",
    "description": "Leela is full of intricate design handmade by skilled craftsmen. Made of Premium artificial leather and adorned with embroidery/tilla/mirrors to reflect the rich culture of Sub Continent Heritage .",
    "price": 1299,
    "images": [
      "/products/IMG_20240331_131245.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 1,
        "available": true
      },
      {
        "size": 37,
        "stock": 1,
        "available": true
      },
      {
        "size": 38,
        "stock": 2,
        "available": true
      },
      {
        "size": 39,
        "stock": 1,
        "available": true
      },
      {
        "size": 40,
        "stock": 1,
        "available": true
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 6,
    "features": [
      "Upper: Embroidery",
      "Inner: Extra padded sole",
      "Sole: Non-Slip",
      "Best for Formal and Casual wear"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "leela",
    "sku": "DO-001-1003-02",
    "rating": 4.509085118887856,
    "reviewCount": 25,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1003-03",
    "name": "Leela",
    "category": "Khussa",
    "description": "Leela is full of intricate design handmade by skilled craftsmen. Made of Premium artificial leather and adorned with embroidery/tilla/mirrors to reflect the rich culture of Sub Continent Heritage .",
    "price": 1299,
    "images": [
      "/products/IMG_20240331_131325.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 1,
        "available": true
      },
      {
        "size": 37,
        "stock": 2,
        "available": true
      },
      {
        "size": 38,
        "stock": 1,
        "available": true
      },
      {
        "size": 39,
        "stock": 1,
        "available": true
      },
      {
        "size": 40,
        "stock": 1,
        "available": true
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 6,
    "features": [
      "Upper: Embroidery",
      "Inner: Extra padded sole",
      "Sole: Non-Slip",
      "Best for Formal and Casual wear\n\""
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "leela",
    "sku": "DO-001-1003-03",
    "rating": 4.83270596255909,
    "reviewCount": 33,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1004-01",
    "name": "Sheesh Mahal",
    "category": "Khussa",
    "description": "Sheesh Mahal is full of intricate design handmade by skilled craftsmen. Made of Premium artificial leather and adorned with embroidery/tilla/mirrors to reflect the rich culture of Sub Continent Heritage .",
    "price": 1299,
    "images": [
      "/products/IMG_20240331_131413.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 2,
        "available": true
      },
      {
        "size": 37,
        "stock": 3,
        "available": true
      },
      {
        "size": 38,
        "stock": 3,
        "available": true
      },
      {
        "size": 39,
        "stock": 2,
        "available": true
      },
      {
        "size": 40,
        "stock": 2,
        "available": true
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 12,
    "features": [
      "Upper: Embroidery",
      "Inner: Extra padded sole",
      "Sole: Non-Slip",
      "Best for Formal and Casual wear"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "sheesh-mahal",
    "sku": "DO-001-1004-01",
    "rating": 4.980758033655005,
    "reviewCount": 52,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1005-04",
    "name": "Jashn e Bahara",
    "category": "Khussa",
    "description": "Jashn e Bahara is full of intricate design handmade by skilled craftsmen. Made of Premium artificial leather and adorned with embroidery/tilla/mirrors to reflect the rich culture of Sub Continent Heritage .",
    "price": 1299,
    "images": [
      "/products/IMG_20240331_131035.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 2,
        "available": true
      },
      {
        "size": 37,
        "stock": 1,
        "available": true
      },
      {
        "size": 38,
        "stock": 2,
        "available": true
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 1,
        "available": true
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 6,
    "features": [
      "Upper: Embroidery",
      "Inner: Extra padded sole",
      "Sole: Non-Slip",
      "Best for Formal and Casual wear"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "jashn-e-bahara",
    "sku": "DO-001-1005-04",
    "rating": 4.855684979002123,
    "reviewCount": 37,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1001-05",
    "name": "Raag",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1400,
    "images": [
      "/products/IMG_20240331_125544.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 2,
        "available": true
      },
      {
        "size": 40,
        "stock": 1,
        "available": true
      },
      {
        "size": 41,
        "stock": 1,
        "available": true
      },
      {
        "size": 42,
        "stock": 2,
        "available": true
      }
    ],
    "totalStock": 6,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "raag",
    "sku": "DO-002-1001-05",
    "rating": 4.780194247771466,
    "reviewCount": 50,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": true,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1001-08",
    "name": "Raag",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1400,
    "images": [
      "https://1drv.ms/i/s!AkuH7mpmviEPc6EWRdwbgpNSVbw?e=E6qaX7"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 2,
        "available": true
      },
      {
        "size": 40,
        "stock": 1,
        "available": true
      },
      {
        "size": 41,
        "stock": 1,
        "available": true
      },
      {
        "size": 42,
        "stock": 1,
        "available": true
      }
    ],
    "totalStock": 5,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "raag",
    "sku": "DO-002-1001-08",
    "rating": 4.670937078472981,
    "reviewCount": 47,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": true,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1003-06",
    "name": "Masakali",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1400,
    "images": [
      "/products/IMG_20240331_130319.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 2,
        "available": true
      },
      {
        "size": 38,
        "stock": 3,
        "available": true
      },
      {
        "size": 39,
        "stock": 5,
        "available": true
      },
      {
        "size": 40,
        "stock": 3,
        "available": true
      },
      {
        "size": 41,
        "stock": 3,
        "available": true
      },
      {
        "size": 42,
        "stock": 2,
        "available": true
      }
    ],
    "totalStock": 18,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "masakali",
    "sku": "DO-002-1003-06",
    "rating": 4.567227805752189,
    "reviewCount": 50,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": true,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1003-07",
    "name": "Masakali",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1400,
    "images": [
      "/products/IMG_20240331_130512.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 2,
        "available": true
      },
      {
        "size": 38,
        "stock": 2,
        "available": true
      },
      {
        "size": 39,
        "stock": 4,
        "available": true
      },
      {
        "size": 40,
        "stock": 4,
        "available": true
      },
      {
        "size": 41,
        "stock": 4,
        "available": true
      },
      {
        "size": 42,
        "stock": 1,
        "available": true
      }
    ],
    "totalStock": 17,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "masakali",
    "sku": "DO-002-1003-07",
    "rating": 4.595941967104412,
    "reviewCount": 35,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1004-01",
    "name": "Kalank",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1400,
    "images": [
      "/products/IMG_20240331_125948.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 1,
        "available": true
      },
      {
        "size": 38,
        "stock": 1,
        "available": true
      },
      {
        "size": 39,
        "stock": 2,
        "available": true
      },
      {
        "size": 40,
        "stock": 1,
        "available": true
      },
      {
        "size": 41,
        "stock": 1,
        "available": true
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 6,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "kalank",
    "sku": "DO-002-1004-01",
    "rating": 4.95326611667245,
    "reviewCount": 36,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-003-1001-01",
    "name": "Haryaali",
    "category": "Sliders",
    "description": "Haryaali is handcrafted using traditional techniques by skilled artisans. Featuring beautiful designs, embellishments and durable construction offering both style and comfort. These intricate, breathable and full of tradition sliders are a must have in every woman's wardrobe",
    "price": 1300,
    "images": [
      "/images/Slider1.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 1,
        "available": true
      },
      {
        "size": 38,
        "stock": 1,
        "available": true
      },
      {
        "size": 39,
        "stock": 1,
        "available": true
      },
      {
        "size": 40,
        "stock": 1,
        "available": true
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 4,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "haryaali",
    "sku": "DO-003-1001-01",
    "rating": 4.897951019130355,
    "reviewCount": 38,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "sliders"
    ],
    "colors": []
  },
  {
    "id": "DO-003-1002-01",
    "name": "Raven",
    "category": "Sliders",
    "description": "Raven is handcrafted using traditional techniques by skilled artisans. Featuring beautiful designs, embellishments and durable construction offering both style and comfort. These intricate, breathable and full of tradition sliders are a must have in every woman's wardrobe",
    "price": 1300,
    "images": [
      "/products/IMG_20240331_125845.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 2,
        "available": true
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 1,
        "available": true
      },
      {
        "size": 40,
        "stock": 2,
        "available": true
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 5,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "raven",
    "sku": "DO-003-1002-01",
    "rating": 4.54297632886371,
    "reviewCount": 34,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "sliders"
    ],
    "colors": []
  },
  {
    "id": "DO-003-1003-03",
    "name": "Henna",
    "category": "Sliders",
    "description": "Henna is handcrafted using traditional techniques by skilled artisans. Featuring beautiful designs, embellishments and durable construction offering both style and comfort. These intricate, breathable and full of tradition sliders are a must have in every woman's wardrobe",
    "price": 1300,
    "images": [
      "/products/IMG_20240331_125719.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 2,
        "available": true
      },
      {
        "size": 38,
        "stock": 3,
        "available": true
      },
      {
        "size": 39,
        "stock": 3,
        "available": true
      },
      {
        "size": 40,
        "stock": 2,
        "available": true
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 10,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "henna",
    "sku": "DO-003-1003-03",
    "rating": 4.664094941895643,
    "reviewCount": 13,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "sliders"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1005-15",
    "name": "Anchal",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2900,
    "images": [
      "/images/Anchal_beige.jpg",
      "/images/Anchal_Off_while_Original_Leather.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel.",
      "Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality.",
      "Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance.",
      "Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time.",
      "Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions.",
      "Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "anchal",
    "sku": "DO-002-1005-15",
    "rating": 4.7740719348155505,
    "reviewCount": 37,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": true,
    "tags": [
      "kolhapuri",
      "premium",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1005-11",
    "name": "Anchal",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2900,
    "images": [
      "/images/Anchal_beige.jpg",
      "/images/Anchal_Off_while_Original_Leather.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel. Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality. Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance. Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time. Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions. Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "anchal",
    "sku": "DO-002-1005-11",
    "rating": 4.836736219912714,
    "reviewCount": 31,
    "isFeatured": true,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "premium",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1005-13",
    "name": "Anchal",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2900,
    "images": [
      "/images/Anchal_beige.jpg",
      "/images/Anchal_Off_while_Original_Leather.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel. Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality. Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance. Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time. Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions. Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "anchal",
    "sku": "DO-002-1005-13",
    "rating": 4.855127722243274,
    "reviewCount": 44,
    "isFeatured": true,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "premium",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1006-01",
    "name": "Dia",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2900,
    "images": [
      "/images/Dia_Beige.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel. Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality. Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance. Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time. Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions. Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "dia",
    "sku": "DO-002-1006-01",
    "rating": 4.86656982244539,
    "reviewCount": 38,
    "isFeatured": true,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "premium",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1006-13",
    "name": "Dia",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2900,
    "images": [
      "/images/Dia_Beige.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel. Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality. Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance. Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time. Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions. Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "dia",
    "sku": "DO-002-1006-13",
    "rating": 4.739026591365031,
    "reviewCount": 34,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "premium",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1006-11",
    "name": "Dia",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2900,
    "images": [
      "/images/Dia_Beige.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel. Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality. Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance. Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time. Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions. Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "dia",
    "sku": "DO-002-1006-11",
    "rating": 4.737235122249014,
    "reviewCount": 33,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "premium",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1007-01",
    "name": "Chashni",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1300,
    "images": [
      "/images/Chashni_Black.jpg",
      "/images/Chashni_Gold.jpg",
      "/images/Chashni_Maroon.jpg",
      "/images/Chashni_Red.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "chashni",
    "sku": "DO-002-1007-01",
    "rating": 4.9571765607156335,
    "reviewCount": 49,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1007-05",
    "name": "Chashni",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1300,
    "images": [
      "/images/Chashni_Black.jpg",
      "/images/Chashni_Gold.jpg",
      "/images/Chashni_Maroon.jpg",
      "/images/Chashni_Red.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "chashni",
    "sku": "DO-002-1007-05",
    "rating": 4.737916122496834,
    "reviewCount": 36,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1007-03",
    "name": "Chashni",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1300,
    "images": [
      "/images/Chashni_Black.jpg",
      "/images/Chashni_Gold.jpg",
      "/images/Chashni_Maroon.jpg",
      "/images/Chashni_Red.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "chashni",
    "sku": "DO-002-1007-03",
    "rating": 4.525090160860565,
    "reviewCount": 15,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1007-02",
    "name": "Chashni",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1300,
    "images": [
      "/images/Chashni_Black.jpg",
      "/images/Chashni_Gold.jpg",
      "/images/Chashni_Maroon.jpg",
      "/images/Chashni_Red.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "chashni",
    "sku": "DO-002-1007-02",
    "rating": 4.768617765181165,
    "reviewCount": 39,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1008-06",
    "name": "Abroo",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1000,
    "images": [
      "/images/Abroo_Copper.jpg",
      "/images/Abroo_Silver.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "abroo",
    "sku": "DO-002-1008-06",
    "rating": 4.513277099267146,
    "reviewCount": 21,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1008-16",
    "name": "Abroo",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1000,
    "images": [
      "/images/Abroo_Copper.jpg",
      "/images/Abroo_Silver.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "abroo",
    "sku": "DO-002-1008-16",
    "rating": 4.763128539142732,
    "reviewCount": 28,
    "isFeatured": true,
    "isNew": true,
    "isOnSale": true,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1009-11",
    "name": "Dhanak",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2900,
    "images": [
      "/images/Dhanak_Beige.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel. Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality. Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance. Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time. Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions. Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "dhanak",
    "sku": "DO-002-1009-11",
    "rating": 4.5546635657846135,
    "reviewCount": 54,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": true,
    "tags": [
      "kolhapuri",
      "premium",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1010-14",
    "name": "Taj",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1900,
    "images": [
      "/images/Taj_Brown.jpg",
      "/images/Taj_Wine.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "taj",
    "sku": "DO-002-1010-14",
    "rating": 4.689243956789332,
    "reviewCount": 34,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1010-10",
    "name": "Taj",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1900,
    "images": [
      "/images/Taj_Brown.jpg",
      "/images/Taj_Wine.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "taj",
    "sku": "DO-002-1010-10",
    "rating": 4.729461738744166,
    "reviewCount": 18,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": true,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1011-13",
    "name": "Alamzeb",
    "category": "Kolhapuri",
    "description": "Traditional kolhapuris made by skilled craftsmen, having a distinctive design element of a toe-loop making it unique in style. These kolhapuris are known for their versatility making them a popular choice for every woman especially for wedding occasions and casual outgoings.",
    "price": 1900,
    "images": [
      "/images/Alamzeb_Dark_brown.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Handcrafted",
      "Premium Quality",
      "Comfortable Fit"
    ],
    "careInstructions": "To maintain the beauty and longevity of your footwear, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "alamzeb",
    "sku": "DO-002-1011-13",
    "rating": 4.876096727683893,
    "reviewCount": 6,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "wedding",
      "casual"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1006-17",
    "name": "Naina",
    "category": "Khussa",
    "description": "Elevate your footwear collection with our Premium Leather Khussa, masterfully handcrafted by the most skilled artisans. These Khussas blend traditional artistry with modern comfort, offering a luxurious experience for your feet.",
    "price": 1999,
    "images": [
      "/images/Naina.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Made from the finest quality leather, these Khussas exude sophistication and durability.",
      "Handcrafted Excellence: Each pair is meticulously handmade, showcasing the exceptional skill and dedication of our artisans.",
      "Traditional Elegance: Featuring intricate patterns and designs, these Khussas celebrate the rich cultural heritage of traditional footwear.",
      "Soft Sole: The soft, cushioned sole ensures a comfortable walking experience, providing support and reducing foot fatigue.",
      "Padded Back: Enhanced with padding at the back, these Khussas prevent chafing and offer extra comfort for prolonged wear.",
      "Versatile Design: Perfect for both casual and formal occasions, these Khussas add a touch of elegance to any ensemble."
    ],
    "careInstructions": "To maintain the beauty and longevity of your Khussas, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "naina",
    "sku": "DO-001-1006-17",
    "rating": 4.983731526205592,
    "reviewCount": 6,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1007-18",
    "name": "Maahi",
    "category": "Khussa",
    "description": "Elevate your footwear collection with our Premium Leather Khussa, masterfully handcrafted by the most skilled artisans. These Khussas blend traditional artistry with modern comfort, offering a luxurious experience for your feet.",
    "price": 1850,
    "images": [
      "/images/Maahi.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Made from the finest quality leather, these Khussas exude sophistication and durability.",
      "Handcrafted Excellence: Each pair is meticulously handmade, showcasing the exceptional skill and dedication of our artisans.",
      "Traditional Elegance: Featuring intricate patterns and designs, these Khussas celebrate the rich cultural heritage of traditional footwear.",
      "Soft Sole: The soft, cushioned sole ensures a comfortable walking experience, providing support and reducing foot fatigue.",
      "Padded Back: Enhanced with padding at the back, these Khussas prevent chafing and offer extra comfort for prolonged wear.",
      "Versatile Design: Perfect for both casual and formal occasions, these Khussas add a touch of elegance to any ensemble."
    ],
    "careInstructions": "To maintain the beauty and longevity of your Khussas, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "maahi",
    "sku": "DO-001-1007-18",
    "rating": 4.955891804196361,
    "reviewCount": 35,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-008-1001-17",
    "name": "Jhoom",
    "category": "Sandal",
    "description": "Indulge in luxury with our Premium Ladies Handmade Sandals, crafted with precision and care by the finest artisans. Each pair is a unique creation that marries traditional craftsmanship with contemporary design, ensuring that you step out in style and comfort.",
    "price": 2800,
    "images": [
      "/images/Jhoom.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Exquisite Craftsmanship: Handcrafted by master artisans, these sandals reflect exceptional skill and attention to detail.",
      "High-Quality Materials: Made from premium materials, ensuring durability, comfort, and a sophisticated appearance.",
      "Elegant Design: Featuring chic and timeless designs, these sandals are perfect for any occasion, from casual outings to formal events.",
      "Comfort Fit: Designed with a focus on comfort, these sandals include cushioned insoles and a perfect fit to keep your feet happy all day long.",
      "Durable Sole: The sturdy sole offers excellent grip and longevity, making these sandals a reliable choice for everyday wear.",
      "Versatile Style: These sandals effortlessly complement a wide range of outfits, adding a touch of elegance and class to your wardrobe."
    ],
    "careInstructions": "To maintain the pristine condition of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "jhoom",
    "sku": "DO-008-1001-17",
    "rating": 4.815178823538645,
    "reviewCount": 54,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "sandal",
      "premium"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1012-01",
    "name": "Tabeer",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2000,
    "images": [
      "/placeholder-product.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel.",
      "Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality.",
      "Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance.",
      "Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time.",
      "Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions.",
      "Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "tabeer",
    "sku": "DO-002-1012-01",
    "rating": 4.822237151089766,
    "reviewCount": 22,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-002-1013-19",
    "name": "Rangrez",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2000,
    "images": [
      "/placeholder-product.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel.",
      "Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality.",
      "Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance.",
      "Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time.",
      "Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions.",
      "Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "rangrez",
    "sku": "DO-002-1013-19",
    "rating": 4.584642415326027,
    "reviewCount": 18,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1008-14",
    "name": "Plain Brown",
    "category": "Khussa",
    "description": "Elevate your footwear collection with our Premium Leather Khussa, masterfully handcrafted by the most skilled artisans. These Khussas blend traditional artistry with modern comfort, offering a luxurious experience for your feet.",
    "price": 1999,
    "images": [
      "/images/BKPlain1.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Made from the finest quality leather, these Khussas exude sophistication and durability.",
      "Handcrafted Excellence: Each pair is meticulously handmade, showcasing the exceptional skill and dedication of our artisans.",
      "Traditional Elegance: Featuring intricate patterns and designs, these Khussas celebrate the rich cultural heritage of traditional footwear.",
      "Soft Sole: The soft, cushioned sole ensures a comfortable walking experience, providing support and reducing foot fatigue.",
      "Padded Back: Enhanced with padding at the back, these Khussas prevent chafing and offer extra comfort for prolonged wear.",
      "Versatile Design: Perfect for both casual and formal occasions, these Khussas add a touch of elegance to any ensemble."
    ],
    "careInstructions": "To maintain the beauty and longevity of your Khussas, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "plain-brown",
    "sku": "DO-001-1008-14",
    "rating": 4.641112777418279,
    "reviewCount": 53,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1009-14",
    "name": "Pattern Brown",
    "category": "Khussa",
    "description": "Elevate your footwear collection with our Premium Leather Khussa, masterfully handcrafted by the most skilled artisans. These Khussas blend traditional artistry with modern comfort, offering a luxurious experience for your feet.",
    "price": 1999,
    "images": [
      "/placeholder-product.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Made from the finest quality leather, these Khussas exude sophistication and durability.",
      "Handcrafted Excellence: Each pair is meticulously handmade, showcasing the exceptional skill and dedication of our artisans.",
      "Traditional Elegance: Featuring intricate patterns and designs, these Khussas celebrate the rich cultural heritage of traditional footwear.",
      "Soft Sole: The soft, cushioned sole ensures a comfortable walking experience, providing support and reducing foot fatigue.",
      "Padded Back: Enhanced with padding at the back, these Khussas prevent chafing and offer extra comfort for prolonged wear.",
      "Versatile Design: Perfect for both casual and formal occasions, these Khussas add a touch of elegance to any ensemble."
    ],
    "careInstructions": "To maintain the beauty and longevity of your Khussas, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "pattern-brown",
    "sku": "DO-001-1009-14",
    "rating": 4.688216308713632,
    "reviewCount": 17,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-001-1010-14",
    "name": "Printed Brown",
    "category": "Khussa",
    "description": "Elevate your footwear collection with our Premium Leather Khussa, masterfully handcrafted by the most skilled artisans. These Khussas blend traditional artistry with modern comfort, offering a luxurious experience for your feet.",
    "price": 1999,
    "images": [
      "https://drive.google.com/file/d/1njK4sZ1A8RMeA9FAJU4xntishxnOMcIF/view?usp=drive_link"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Made from the finest quality leather, these Khussas exude sophistication and durability.",
      "Handcrafted Excellence: Each pair is meticulously handmade, showcasing the exceptional skill and dedication of our artisans.",
      "Traditional Elegance: Featuring intricate patterns and designs, these Khussas celebrate the rich cultural heritage of traditional footwear.",
      "Soft Sole: The soft, cushioned sole ensures a comfortable walking experience, providing support and reducing foot fatigue.",
      "Padded Back: Enhanced with padding at the back, these Khussas prevent chafing and offer extra comfort for prolonged wear.",
      "Versatile Design: Perfect for both casual and formal occasions, these Khussas add a touch of elegance to any ensemble."
    ],
    "careInstructions": "To maintain the beauty and longevity of your Khussas, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "printed-brown",
    "sku": "DO-001-1010-14",
    "rating": 4.858802765313834,
    "reviewCount": 49,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "khussa",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-006-1001-01",
    "name": "Royal Kolhapuri",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2000,
    "images": [
      "/placeholder-product.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel.",
      "Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality.",
      "Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance.",
      "Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time.",
      "Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions.",
      "Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "royal-kolhapuri",
    "sku": "DO-006-1001-01",
    "rating": 4.64582912026083,
    "reviewCount": 8,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-006-1001-14",
    "name": "Classy Kolhapuri",
    "category": "Kolhapuri",
    "description": "Step into elegance and tradition with our Premium Leather Kolhapuri, meticulously handcrafted by the finest artisans. Each pair is a testament to the timeless art of shoemaking, showcasing exquisite craftsmanship and attention to detail.",
    "price": 2000,
    "images": [
      "/placeholder-product.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals promise durability and a rich, luxurious feel.",
      "Handcrafted Excellence: Every pair is individually handmade by skilled artisans, ensuring uniqueness and superior quality.",
      "Traditional Design: Embrace the heritage of Kolhapuri with intricate designs that reflect cultural richness and elegance.",
      "Comfort Fit: Designed for ultimate comfort, our sandals feature a perfect fit that molds to your feet over time.",
      "Durable Sole: The sturdy sole provides excellent grip and longevity, making these Kolhapuri perfect for daily wear or special occasions.",
      "Versatile Style: Ideal for both casual and formal attire, these sandals add a touch of sophistication to any outfit."
    ],
    "careInstructions": "To maintain the beauty and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "classy-kolhapuri",
    "sku": "DO-006-1001-14",
    "rating": 4.713525068584449,
    "reviewCount": 47,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "kolhapuri",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-008-1001-14",
    "name": "Mansabdaar",
    "category": "Sandal",
    "description": "Discover unparalleled craftsmanship with our Premium Leather Sandals for Men, meticulously handcrafted by the finest artisans. Each pair is a testament to tradition and quality, designed to offer exceptional comfort and timeless style.",
    "price": 6000,
    "images": [
      "/images/SandalB1.jpg",
      "/images/SandalW2.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Leather: Crafted from the highest quality leather, these sandals ensure durability and a refined look that only improves with age.",
      "Artisan Craftsmanship: Each pair is individually handmade by skilled artisans, showcasing expert craftsmanship and attention to detail.",
      "Elegant Design: Featuring a sleek and sophisticated design, these sandals are perfect for any occasion, from casual outings to formal events.",
      "Comfort Fit: Designed with your comfort in mind, these sandals include a cushioned footbed and a supportive fit that adapts to your feet over time.",
      "Durable Sole: The robust sole provides excellent grip and long-lasting wear, making these sandals a reliable choice for everyday use.",
      "Versatile Style: Ideal for pairing with both casual and semi-formal attire, these sandals add a touch of elegance to your wardrobe."
    ],
    "careInstructions": "To maintain the quality and longevity of your sandals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "mansabdaar",
    "sku": "DO-008-1001-14",
    "rating": 4.865494537054179,
    "reviewCount": 46,
    "isFeatured": false,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "sandal",
      "premium",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-007-1007-09",
    "name": "Mojari",
    "category": "Chapal",
    "description": "Experience the epitome of luxury with our Premium Leather Chapal for Men, expertly handcrafted by the finest artisans using original cow skin. Each pair is a testament to the rich tradition of shoemaking, offering superior comfort, durability, and style.",
    "price": 3500,
    "images": [
      "/images/KM1.jpg",
      "/images/KM2.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Cow Skin Leather: Made from authentic cow skin, these chapals provide a rich, luxurious texture and exceptional durability.",
      "Artisan Craftsmanship: Handcrafted by skilled artisans, each pair showcases meticulous attention to detail and unparalleled craftsmanship.",
      "Traditional Design: Reflecting the timeless elegance of traditional chapals, these sandals feature intricate designs and patterns that exude cultural heritage.",
      "Comfort Fit: Designed for ultimate comfort, these chapals include a cushioned footbed and a supportive fit that molds to your feet over time.",
      "Durable Sole: The sturdy sole ensures excellent grip and long-lasting wear, making these chapals perfect for both everyday use and special occasions.",
      "Versatile Style: Ideal for pairing with both traditional and contemporary outfits, these chapals add a touch of sophistication to any wardrobe."
    ],
    "careInstructions": "To maintain the quality and longevity of your chapals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "mojari",
    "sku": "DO-007-1007-09",
    "rating": 4.689320700155459,
    "reviewCount": 32,
    "isFeatured": true,
    "isNew": false,
    "isOnSale": false,
    "tags": [
      "chapal",
      "premium",
      "leather"
    ],
    "colors": []
  },
  {
    "id": "DO-007-1007-01",
    "name": "Mojari Black",
    "category": "Chapal",
    "description": "Experience the epitome of luxury with our Premium Leather Chapal for Men, expertly handcrafted by the finest artisans. Each pair is a testament to the rich tradition of shoemaking, offering superior comfort, durability, and style.",
    "price": 3500,
    "images": [
      "/images/KM1.jpg",
      "/images/KM2.jpg"
    ],
    "sizes": [
      {
        "size": 36,
        "stock": 0,
        "available": false
      },
      {
        "size": 37,
        "stock": 0,
        "available": false
      },
      {
        "size": 38,
        "stock": 0,
        "available": false
      },
      {
        "size": 39,
        "stock": 0,
        "available": false
      },
      {
        "size": 40,
        "stock": 0,
        "available": false
      },
      {
        "size": 41,
        "stock": 0,
        "available": false
      },
      {
        "size": 42,
        "stock": 0,
        "available": false
      }
    ],
    "totalStock": 0,
    "features": [
      "Genuine Cow Skin Leather: Made from authentic leather, these chapals provide a rich, luxurious texture and exceptional durability.",
      "Artisan Craftsmanship: Handcrafted by skilled artisans, each pair showcases meticulous attention to detail and unparalleled craftsmanship.",
      "Traditional Design: Reflecting the timeless elegance of traditional chapals, these sandals feature intricate designs and patterns that exude cultural heritage.",
      "Comfort Fit: Designed for ultimate comfort, these chapals has a supportive fit that molds to your feet over time.",
      "Durable Sole: The sturdy sole ensures excellent grip and long-lasting wear, making these chapals perfect for both everyday use and special occasions.",
      "Versatile Style: Ideal for pairing with both traditional and contemporary outfits, these chapals add a touch of sophistication to any wardrobe."
    ],
    "careInstructions": "To maintain the quality and longevity of your chapals, avoid exposure to water and moisture. Clean with a soft, dry cloth and store in a cool, dry place.",
    "slug": "mojari-black",
    "sku": "DO-007-1007-01",
    "rating": 4.808605911175209,
    "reviewCount": 31,
    "isFeatured": false,
    "isNew": true,
    "isOnSale": false,
    "tags": [
      "chapal",
      "premium",
      "leather"
    ],
    "colors": []
  }
];

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Ayesha Khan',
    rating: 5,
    date: '2024-01-15',
    comment: 'Absolutely stunning Khussas! The embroidery work is exquisite and the quality is exceptional. Perfect for my sister\'s wedding.',
    verified: true,
  },
  {
    id: '2',
    name: 'Fatima Ahmed',
    rating: 5,
    date: '2024-01-10',
    comment: 'The Kolhapuris are so comfortable! I wore them all day at a mehendi function and my feet felt great. Highly recommended!',
    verified: true,
  },
  {
    id: '3',
    name: 'Sara Malik',
    rating: 4,
    date: '2024-01-05',
    comment: 'Beautiful craftsmanship and fast delivery. The sliders are perfect for casual wear. Will definitely order again.',
    verified: true,
  },
  {
    id: '4',
    name: 'Hina Raza',
    rating: 5,
    date: '2023-12-28',
    comment: 'The premium leather Khussa exceeded my expectations. The soft sole makes it so comfortable. Worth every rupee!',
    verified: true,
  },
  {
    id: '5',
    name: 'Zainab Ali',
    rating: 5,
    date: '2023-12-20',
    comment: 'Ordered for Eid and they arrived beautifully packaged. The attention to detail is amazing. Love supporting artisan work!',
    verified: true,
  },
  {
    id: '6',
    name: 'Ahmed Hassan',
    rating: 5,
    date: '2023-12-15',
    comment: 'Got the Mojari for my wedding. The leather quality is top-notch and they look incredibly elegant. Best chapals I\'ve ever owned.',
    verified: true,
  },
]

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(p => p.slug === slug)
}

export const getProductsByCategory = (category: Product['category']): Product[] => {
  return products.filter(p => p.category === category)
}

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.isFeatured)
}

export const getNewArrivals = (): Product[] => {
  return products.filter(p => p.isNew)
}

export const getSaleProducts = (): Product[] => {
  return products.filter(p => p.isOnSale)
}

export const getRelatedProducts = (currentProductId: string, category: string, limit: number = 4): Product[] => {
  return products
    .filter(p => p.category === category && p.id !== currentProductId)
    .slice(0, limit)
}

export const formatPrice = (price: number): string => {
  return `PKR ${price.toLocaleString()}`
}

export const categories = [
  { name: 'Khussa', slug: 'khussa', description: 'Traditional embroidered footwear' },
  { name: 'Kolhapuri', slug: 'kolhapuri', description: 'Classic toe-loop sandals' },
  { name: 'Sliders', slug: 'sliders', description: 'Comfortable everyday wear' },
  { name: 'Sandal', slug: 'sandal', description: 'Premium handcrafted sandals' },
  { name: 'Chapal', slug: 'chapal', description: 'Traditional leather chapals' },
]
