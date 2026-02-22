import Strawberry from '../../assets/strawberry.png'
import Butter from '../../assets/butter.png'
import Eggs from '../../assets/eggs.png'
import Cabbage from '../../assets/cabbage.png'
import Eggplant from '../../assets/eggplant.png'
import Shrimp from '../../assets/shrimp.png'
import Kiwi from '../../assets/kiwi.png'
import Capsicum from '../../assets/capsicum.png'
import Broccoli from '../../assets/broccoli.png'
import Yogurt from '../../assets/yogurt.png'
import Beef from '../../assets/beef.png'
import ChickenBreast from '../../assets/chicken-breast.png'
import Kale from '../../assets/kale.png'
import Cheese from '../../assets/cheese.png'
import CondensedMilk from '../../assets/condensed-milk.png'
import Salmon from '../../assets/salmon.png'
import Banana from '../../assets/banana.png' 
import Milk from '../../assets/milk.png'
import Pineapple from '../../assets/pineapple.png'
import Tofu from '../../assets/tofu.png'
import Tilapia from '../../assets/tilapia.png'
import SliceCheese from '../../assets/slice-cheese.png'
import RicottaCheese from '../../assets/ricotta-cheese.png'
import Grapes from '../../assets/grapes.png'
import Lettuce from '../../assets/lettuce.png'


const products = [
    {
        id: 1,
        name: 'Strawberry',
        price: 300.00,
        oldPrice: 400.00,
        quantity:'kg',
        onSale:true,
        category:'Fruits',
        aosDelay:'0',
        Nutritions_1:'Rich in Vitamin C',
        Nutritions_2: 'High in antioxidants',
        Nutritions_3: 'Low in calories',
        Nutritions_4: 'Good for heart health',
        image: Strawberry
    },
    {
        id: 2,
        name: 'Butter',
        price: 200.00,
        oldPrice: 150.00,
        quantity:'packet',
        onSale:true,
        category:'Dairy',
        aosDelay:'0',
        Nutritions_1:'High in healthy fats',
        Nutritions_2: 'Provides Vitamin A',
        Nutritions_3: 'Adds energy',
        Nutritions_4: 'Enhances flavor',
        image: Butter
    },
    {
        id: 3,
        name: 'Eggs',
        price: 10.00,
        oldPrice: 13.00,
        quantity:'piece',
        onSale:true,
        category:'Dairy',
        aosDelay:'100',
        Nutritions_1:'High-quality protein',
        Nutritions_2: 'Rich in Vitamin B12',
        Nutritions_3: 'Supports muscle growth',
        Nutritions_4: 'Good for brain health',
        image: Eggs
    },
    {
        id: 4,
        name: 'Cabbage',
        price: 300.00,
        oldPrice: 400.00,
        quantity:'kg',
        onSale:true,
        category:'Vegetables',
        aosDelay:'100',
        Nutritions_1:'Low calorie vegetable',
        Nutritions_2: 'High in antioxidants',
        Nutritions_3: 'Supports brain health',
        Nutritions_4: 'Good source of fiber',
        image: Cabbage 
    },
    {
        id: 5,
        name: 'Eggplant',
        price: 200.00,
        oldPrice: 350.00,
        quantity:'kg',
        onSale:true,
        category:'Vegetables',
        aosDelay:'200',
        Nutritions_1:'Low calorie vegetable',
        Nutritions_2: 'High in antioxidants',
        Nutritions_3: 'Supports brain health',
        Nutritions_4: 'Good source of fiber',
        image: Eggplant 
    },
    {
        id: 6,
        name: 'Shrimp',
        price: 500.00,
        oldPrice: 630.00,
        quantity:'kg',
        onSale:true,
        category:'SeaFood',
        aosDelay:'200',
        Nutritions_1:'High in protein',
        Nutritions_2: 'Low in calories',
        Nutritions_3: 'Rich in omega-3 fatty acids',
        Nutritions_4: 'Supports heart health',
        image: Shrimp 
    },
    {
        id: 7,
        name: 'Kiwi',
        price: 800.00,
        oldPrice: 600.00,
        quantity:'kg',
        onSale:true,
        category:'Fruits',
        aosDelay:'300',
        Nutritions_1:'Excellent source of Vitamin C',
        Nutritions_2: 'High in dietary fiber',
        Nutritions_3: 'Supports digestion',
        Nutritions_4: 'Boosts immunity',
        image: Kiwi 
    },
    {
        id: 8,
        name: 'Capsicum',
        price: 200.00,
        oldPrice: 180.00,
        quantity:'kg',
        onSale:true,
        category:'Vegetables',
        aosDelay:'300',
        Nutritions_1:'High in Vitamin C',
        Nutritions_2: 'Rich in antioxidants',
        Nutritions_3: 'Boosts immunity',
        Nutritions_4: 'Good for eye health',
        image: Capsicum 
    },
    {
        id: 9,
        name: 'Broccoli',
        price: 500.00,
        oldPrice: 400.00,
        quantity:'kg',
        onSale:true,
        category:'Vegetables',
        aosDelay:'400',
        Nutritions_1:'High in fiber',
        Nutritions_2: 'Rich in Vitamin C & K',
        Nutritions_3: 'Supports immune system',
        Nutritions_4: 'Contains anti-cancer compounds',
        image: Broccoli 
    },
    {
        id: 10,
        name: 'Yogurt',
        price: 180.00,
        oldPrice: 150.00,
        quantity:'kg',
        onSale:false,
        category:'Dairy',
        aosDelay:'400',
        Nutritions_1:'Contains probiotics',
        Nutritions_2: 'Supports gut health',
        Nutritions_3: 'High in calcium',
        Nutritions_4: 'Boosts immunity',
        image: Yogurt 
    },
    {
        id: 11,
        name: 'Beef',
        price: 2180.00,
        oldPrice: 2500.00,
        quantity:'kg',
        onSale:false,
        category:'SeaFood',
        aosDelay:'500',
        Nutritions_1:'High-quality protein',
        Nutritions_2: 'Rich in iron',
        Nutritions_3: 'Supports muscle growth',
        Nutritions_4: 'Provides Vitamin B12',
        image: Beef 
    },
    {
        id: 12,
        name: 'ChickenBreast',
        price: 120.00,
        oldPrice: 150.00,
        quantity:'kg',
        onSale:true,
        category:'SeaFood',
        aosDelay:'500',
        Nutritions_1:'Lean protein source',
        Nutritions_2: 'Low in fat',
        Nutritions_3: 'Supports muscle building',
        Nutritions_4: 'Good for weight management',
        image: ChickenBreast 
    },
    {
        id: 13,
        name: 'Kale',
        price: 80.00,
        oldPrice: 50.00,
        quantity:'kg',
        onSale:false,
        category:'Vegetables',
        aosDelay:'600',
        Nutritions_1:'Superfood rich in nutrients',
        Nutritions_2: 'High in iron & calcium',
        Nutritions_3: 'Excellent source of Vitamin K',
        Nutritions_4: 'Supports bone health',
        image: Kale 
    },
    {
        id: 14,
        name: 'Cheese',
        price: 110.00,
        oldPrice: 130.00,
        quantity:'packet',
        onSale:true,
        category:'Dairy',
        aosDelay:'600',
        Nutritions_1:'Rich in calcium',
        Nutritions_2: 'Good source of protein',
        Nutritions_3: 'Supports bone health',
        Nutritions_4: 'High in healthy fats',
        image: Cheese 
    },
    {
        id: 15,
        name: 'CondensedMilk',
        price: 380.00,
        oldPrice: 370.00,
        quantity:'packet',
        onSale:false,
        category:'Dairy',
        aosDelay:'700',
        Nutritions_1:'High in calories',
        Nutritions_2: 'Rich in calcium',
        Nutritions_3: 'Provides quick energy',
        Nutritions_4: 'Used in desserts',
        image: CondensedMilk 
    },
    {
        id: 16,
        name: 'Salmon',
        price: 250.00,
        oldPrice: 230.00,
        quantity:'kg',
        onSale:false,
        category:'SeaFood',
        aosDelay:'700',
        Nutritions_1:'Rich in omega-3 fatty acids',
        Nutritions_2: 'High in protein',
        Nutritions_3: 'Supports heart health',
        Nutritions_4: 'Anti-inflammatory',
        image: Salmon 
    },
    {
        id: 17,
        name: 'Banana ',
        price: 90.00,
        oldPrice: 110.00,
        quantity:'piece',
        onSale:true,
        category:'Fruits',
        aosDelay:'800',
        Nutritions_1:'High in potassium',
        Nutritions_2: 'Provides quick energy',
        Nutritions_3: 'Supports heart health',
        Nutritions_4: 'Good for digestion',
        image: Banana  
    },
    {
        id: 18,
        name: 'Milk',
        price: 100.00,
        oldPrice: 130.00,
        quantity:'packet',
        onSale:false,
        category:'Dairy',
        aosDelay:'800',
        Nutritions_1:'High in calcium',
        Nutritions_2: 'Good source of protein',
        Nutritions_3: 'Supports bone strength',
        Nutritions_4: 'Contains Vitamin D',
        image: Milk 
    },
    {
        id: 19,
        name: 'Pineapple',
        price: 50.00,
        oldPrice: 80.00,
        quantity:'piece',
        onSale:false,
        category:'Fruits',
        aosDelay:'900',
        Nutritions_1:'Rich in Vitamin C',
        Nutritions_2: 'Contains digestive enzymes (bromelain)',
        Nutritions_3: 'Boosts immunity',
        Nutritions_4: 'Anti-inflammatory properties',
        image: Pineapple 
    },
    {
        id: 20,
        name: 'Tofu',
        price: 70.00,
        oldPrice: 90.00,
        quantity:'packet',
        onSale:false,
        category:'Dairy',
        aosDelay:'900',
        Nutritions_1:'Plant-based protein',
        Nutritions_2: 'Low in calories',
        Nutritions_3: 'Rich in iron & calcium',
        Nutritions_4: 'Good for heart health',
        image: Tofu 
    },
    {
        id: 21,
        name: 'Tilapia',
        price: 170.00,
        oldPrice: 210.00,
        quantity:'kg',
        onSale:true,
        category:'SeaFood',
        aosDelay:'1000',
        Nutritions_1:'Lean protein',
        Nutritions_2: 'Low in fat',
        Nutritions_3: 'Rich in Vitamin B12',
        Nutritions_4: 'Supports muscle health',
        image: Tilapia 
    },
    {
        id: 22,
        name: 'SliceCheese',
        price: 40.00,
        oldPrice: 50.00,
        quantity:'packet',
        onSale:false,
        category:'Dairy',
        aosDelay:'1000',
        Nutritions_1:'Provides calcium',
        Nutritions_2: 'Good source of protein',
        Nutritions_3: 'Adds energy',
        Nutritions_4: 'Convenient dairy option',
        image: SliceCheese  
    },
    {
        id: 23,
        name: 'RicottaCheese',
        price: 100.00,
        oldPrice: 90.00,
        quantity:'packet',
        onSale:true,
        category:'Dairy',
        aosDelay:'1100',
        Nutritions_1:'High in protein',
        Nutritions_2: 'Rich in calcium',
        Nutritions_3: 'Lower fat than many cheeses',
        Nutritions_4: 'Supports muscle repair',
        image: RicottaCheese 
    },
    {
        id: 24,
        name: 'Grapes',
        price: 150.00,
        oldPrice: 100.00,
        quantity:'kg',
        onSale:true,
        category:'Fruits',
        aosDelay:'1100',
        Nutritions_1:'Rich in antioxidants',
        Nutritions_2: 'Supports heart health',
        Nutritions_3: 'Hydrating fruit',
        Nutritions_4: 'Contains Vitamin K',
        image: Grapes
    },
    {
        id: 25,
        name: 'Lettuce',
        price: 140.00,
        oldPrice: 130.00,
        quantity:'kg',
        onSale:false,
        category:'Vegetables',
        aosDelay:'1200',
        Nutritions_1:'Low in calories',
        Nutritions_2: 'Hydrating vegetable',
        Nutritions_3: 'Contains Vitamin A & K',
        Nutritions_4: 'Supports digestion',
        image: Lettuce
    }
];

export default products