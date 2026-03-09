import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, '../data/database.json');

const categories = [
    { id: 'hair-accessories', title: { en: 'Hair Accessories', vi: 'Phụ kiện tóc' }, img: 'https://images.unsplash.com/photo-1518891775351-2402450bb43c?q=80&w=2000&auto=format&fit=crop' },
    { id: 'jewelry', title: { en: 'Jewelry / Accessories', vi: 'Trang sức / Phụ kiện' }, img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=2070&auto=format&fit=crop' },
    { id: 'phone-accessories', title: { en: 'Phone Accessories', vi: 'Phụ điện điện thoại' }, img: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?q=80&w=2076&auto=format&fit=crop' },
    { id: 'personal-accessories', title: { en: 'Personal Accessories', vi: 'Phụ kiện cá nhân' }, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=2069&auto=format&fit=crop' },
    { id: 'stationery', title: { en: 'Stationery', vi: 'Văn phòng phẩm' }, img: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?q=80&w=2072&auto=format&fit=crop' },
    { id: 'cosmetics', title: { en: 'Cosmetics', vi: 'Mỹ phẩm' }, img: 'https://images.unsplash.com/photo-1596462502278-27bfaf41039a?q=80&w=1915&auto=format&fit=crop' },
    { id: 'gifts', title: { en: 'Gifts', vi: 'Quà tặng' }, img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2070&auto=format&fit=crop' },
    { id: 'clothing-accessories', title: { en: 'Clothing Accessories', vi: 'Phụ kiện thời trang' }, img: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=2102&auto=format&fit=crop' },
    { id: 'handmade', title: { en: 'Handmade Crafts', vi: 'Đồ thủ công' }, img: 'https://images.unsplash.com/photo-1528699633788-424224dc89b5?q=80&w=2070&auto=format&fit=crop' },
];

const categoryData = {
    'hair-accessories': {
        themes: [
            { en: 'scrunchie', vi: 'dây buộc tóc' },
            { en: 'hairclip', vi: 'kẹp tóc' },
            { en: 'headband', vi: 'băng đô' },
            { en: 'bow', vi: 'nơ' }
        ],
        ids: ['1518891775351-2402450bb43c', '1629731633512-421731633512', '1601612711684-118492c2b3e8', '15600149028a9-06390119583b']
    },
    'jewelry': {
        themes: [
            { en: 'earrings', vi: 'bông tai' },
            { en: 'necklace', vi: 'vòng cổ' },
            { en: 'ring', vi: 'nhẫn' },
            { en: 'bracelet', vi: 'vòng tay' }
        ],
        ids: ['1535632066927-ab7c9ab60908', '1611591437281-0d7ae73a840c', '1605100804763-289b67f13c6a', '1599643478524-df4d9eb0df8a']
    },
    'phone-accessories': {
        themes: [
            { en: 'phonecase', vi: 'ốp lưng' },
            { en: 'phonestrap', vi: 'dây treo' },
            { en: 'popsocket', vi: 'giá đỡ' },
            { en: 'stand', vi: 'đế' }
        ],
        ids: ['1592890288564-76628a30a657', '1621508687799-a95573489953', '1603539947846-9f379f8fa510', '1586940801833-286a1df881db']
    },
    'personal-accessories': {
        themes: [
            { en: 'mirror', vi: 'gương' },
            { en: 'wallet', vi: 'ví' },
            { en: 'pouch', vi: 'túi đựng' },
            { en: 'comb', vi: 'lược' }
        ],
        ids: ['1584917865442-de89df76afd3', '1590874103328-e300bd1b83d9', '1584916201218-c214c7743d83', '1601124447447-0e9e24022874']
    },
    'stationery': {
        themes: [
            { en: 'stickers', vi: 'hình dán' },
            { en: 'pen', vi: 'bút' },
            { en: 'notebook', vi: 'sổ tay' },
            { en: 'washi', vi: 'băng dính' }
        ],
        ids: ['1456735190827-d1262f71b8a3', '1572375992501-44755b4ee3f7', '1568205612837-5e1430ad1224', '1531346878377-f9be2c47bd80']
    },
    'cosmetics': {
        themes: [
            { en: 'liptint', vi: 'son môi' },
            { en: 'handcream', vi: 'kem tay' },
            { en: 'perfume', vi: 'nước hoa' },
            { en: 'palette', vi: 'phấn mắt' }
        ],
        ids: ['1596462502278-27bfaf41039a', '1611079545465-27a3a0e1c251', '1599305090598-f547846282f9', '1594125311687-0b2a3035543c']
    },
    'gifts': {
        themes: [
            { en: 'plush', vi: 'gấu bông' },
            { en: 'keychain', vi: 'móc khóa' },
            { en: 'keyring', vi: 'móc treo' },
            { en: 'blindbox', vi: 'hộp mù' }
        ],
        ids: ['1549465220-1a8b9238cd48', '1608248543803-c0adb30fc2c3', '15545568854b0-a309990520a7', '1608248543803-c0adb30fc2c3']
    },
    'clothing-accessories': {
        themes: [
            { en: 'socks', vi: 'tất' },
            { en: 'scarf', vi: 'khăn quàng' },
            { en: 'handkerchief', vi: 'khăn tay' },
            { en: 'belt', vi: 'thắt lưng' }
        ],
        ids: ['1591195853828-11db59a44f6b', '1620916566398-09f1d02c8172', '1595341888016-f38b2569e26e', '1591195853828-11db59a44f6b']
    },
    'handmade': {
        themes: [
            { en: 'yarn', vi: 'len' },
            { en: 'needle', vi: 'kim khâu' },
            { en: 'clay', vi: 'đất sét' },
            { en: 'pottery', vi: 'gốm sứ' }
        ],
        ids: ['1528699633788', '1626225010696-653a9cd10313', '1603415175653-b09e03022513', '1595351298453-653a9cd10313']
    }
};

const generateProducts = () => {
    const products = [];
    let idCounter = 1;

    categories.forEach(cat => {
        const data = categoryData[cat.id];
        for (let i = 1; i <= 20; i++) {
            const theme = data.themes[i % data.themes.length];
            const photoId = data.ids[i % data.ids.length];
            products.push({
                id: idCounter++,
                name: {
                    en: `${cat.title.en.split(' ')[0]} ${theme.en.charAt(0).toUpperCase() + theme.en.slice(1)} ${i}`,
                    vi: `${cat.title.vi.split(' ')[0]} ${theme.vi} ${i}`
                },
                price: `$${(Math.random() * 20 + 3).toFixed(2)}`,
                category: cat.id,
                img: `https://images.unsplash.com/photo-${photoId}?q=80&w=800&auto=format&fit=crop`,
                description: {
                    en: `This is an adorable ${theme.en} from our ${cat.title.en} collection.`,
                    vi: `Đây là một món ${theme.vi} cực kỳ đáng yêu từ bộ sưu tập ${cat.title.vi} của chúng mình.`
                }
            });
        }
    });

    return products;
};

const data = {
    categories,
    products: generateProducts(),
    orders: []
};

fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
console.log(`Seeded ${data.products.length} bilingual products to database.json`);
