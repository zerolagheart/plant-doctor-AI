import asyncio
from sqlalchemy import select
from app.database import engine, Base, AsyncSessionLocal
from app.models.user import User
from app.models.plant import Plant
from app.models.disease import Disease
from app.models.scan import Scan
from app.models.community import CommunityPost, CommunityComment
from app.services.auth_service import get_password_hash
from datetime import datetime

async def seed_database():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        # Check if already seeded
        res = await session.execute(select(User).where(User.email == "demo@plantdoctor.ai"))
        if res.scalars().first():
            print("Database already seeded!")
            return

        print("Seeding database with production botanical data...")

        # 1. Create Default Users
        demo_user = User(
            id="usr_demo_123",
            email="demo@plantdoctor.ai",
            hashed_password=get_password_hash("demo1234"),
            full_name="Dr. Flora Green",
            avatar_url="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
            role="botanist"
        )
        session.add(demo_user)

        # 2. Seed Plant Library
        plants = [
            Plant(
                id="plt_monstera",
                name="Monstera Deliciosa",
                scientific_name="Monstera deliciosa",
                category="Indoor",
                description="Iconic tropical houseplant famous for its split fenestrated leaves. Native to southern Mexico rainforests.",
                sunlight="Bright Indirect",
                watering="Moderate",
                humidity="High (60%+)",
                care_level="Easy",
                image_url="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80",
                common_diseases=["dis_root_rot", "dis_spider_mites"]
            ),
            Plant(
                id="plt_tomato",
                name="Heirloom Tomato",
                scientific_name="Solanum lycopersicum",
                category="Vegetables",
                description="Popular warm-season vegetable prized for juicy, flavorful red produce. Requires sturdy cages or stakes.",
                sunlight="Full Sun",
                watering="High",
                humidity="Medium (40-60%)",
                care_level="Intermediate",
                image_url="https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80",
                common_diseases=["dis_late_blight", "dis_blossom_rot"]
            ),
            Plant(
                id="plt_fiddle",
                name="Fiddle Leaf Fig",
                scientific_name="Ficus lyrata",
                category="Indoor",
                description="Stunning broad-leaf indoor tree with violin-shaped glossy green foliage.",
                sunlight="Bright Indirect",
                watering="Moderate",
                humidity="Medium (40-60%)",
                care_level="Expert",
                image_url="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80",
                common_diseases=["dis_bacterial_spot", "dis_root_rot"]
            ),
            Plant(
                id="plt_rose",
                name="Hybrid Tea Rose",
                scientific_name="Rosa × hybrida",
                category="Outdoor",
                description="Classic fragrant garden bloom requiring sunny exposure and rich soil nutrients.",
                sunlight="Full Sun",
                watering="Moderate",
                humidity="Medium (40-60%)",
                care_level="Intermediate",
                image_url="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
                common_diseases=["dis_black_spot", "dis_powdery_mildew"]
            ),
            Plant(
                id="plt_lemon",
                name="Meyer Lemon Tree",
                scientific_name="Citrus × meyeri",
                category="Fruits",
                description="Sweet hybrid citrus that thrives in sunny patios or bright indoor sunrooms.",
                sunlight="Full Sun",
                watering="High",
                humidity="High (60%+)",
                care_level="Intermediate",
                image_url="https://images.unsplash.com/photo-1534531141161-e49d1182749e?auto=format&fit=crop&w=800&q=80",
                common_diseases=["dis_citrus_canker", "dis_spider_mites"]
            )
        ]
        for p in plants:
            session.add(p)

        # 3. Seed Diseases
        diseases = [
            Disease(
                id="dis_late_blight",
                name="Late Blight",
                scientific_name="Phytophthora infestans",
                affected_plants=["Tomato", "Potato", "Eggplant"],
                severity="High",
                description="Destructive water mold that causes dark water-soaked leaf spots, white fuzzy fungal growth under humid conditions, and rapid foliar collapse.",
                symptoms=[
                    "Irregular dark brown/black lesions on upper leaves",
                    "White cottony fungal growth on leaf undersides",
                    "Rapid leaf wilting and stem browning within 3-5 days"
                ],
                cause="Oomycete spore spread via high humidity (>90%) and rain splash between 60°F-75°F.",
                treatment_organic=["Apply liquid copper octanoate every 7 days.", "Prune heavily infected bottom branches."],
                treatment_chemical=["Foliar application of Chlorothalonil or Mancozeb systemic fungicide."],
                prevention=["Ensure drip irrigation only", "Space plants 36 inches apart", "Mulch base to block soil spores"],
                image_url="https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80"
            ),
            Disease(
                id="dis_root_rot",
                name="Root Rot & Pythium Blight",
                scientific_name="Pythium / Phytophthora spp.",
                affected_plants=["Monstera Deliciosa", "Fiddle Leaf Fig", "Peace Lily", "Pothos"],
                severity="Critical",
                description="Fungal decay of the root system triggered by soggy, waterlogged soil conditions and poor pot drainage.",
                symptoms=[
                    "Yellowing lower leaves despite wet soil",
                    "Black, mushy, foul-smelling root system",
                    "Stunted growth and leaf drop"
                ],
                cause="Anaerobic soil bacteria thriving in waterlogged media lacking air aeration.",
                treatment_organic=["Unpot immediately, wash off old soil, trim mushy black roots, and soak in 3% hydrogen peroxide."],
                treatment_chemical=["Mefenoxam or Fosetyl-Al root drench."],
                prevention=["Use pots with drainage holes", "Incorporate 30% perlite in potting mix", "Water only when top 2 inches feel dry"],
                image_url="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80"
            ),
            Disease(
                id="dis_powdery_mildew",
                name="Powdery Mildew",
                scientific_name="Podosphaera / Erysiphe spp.",
                affected_plants=["Rose Bush", "Zucchini", "Cucumber", "Grapevine"],
                severity="Moderate",
                description="Widespread fungal infection characterized by a dust-like white coat covering leaves, stems, and buds.",
                symptoms=[
                    "White or gray powdery coating on upper leaf surfaces",
                    "Curling and distortion of young leaves",
                    "Premature yellowing and leaf loss"
                ],
                cause="High atmospheric humidity combined with dry leaf surfaces in shaded environments.",
                treatment_organic=["Spray potassium bicarbonate or neem oil solution every 5 days."],
                treatment_chemical=["Myclobutanil or Sulfur foliar spray."],
                prevention=["Place plants in full sun (6+ hours)", "Increase airflow with canopy pruning"],
                image_url="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
            )
        ]
        for d in diseases:
            session.add(d)

        # 4. Seed Sample Scan History
        sample_scan = Scan(
            id="scn_sample_1",
            user_id=demo_user.id,
            plant_name="Heirloom Tomato",
            disease_name="Late Blight (Phytophthora infestans)",
            confidence=0.964,
            severity="High",
            affected_area_percentage=14.8,
            bounding_boxes=[
                {"id": "bbox-1", "x": 0.22, "y": 0.35, "width": 0.38, "height": 0.28, "label": "Primary Lesion Zone"},
                {"id": "bbox-2", "x": 0.65, "y": 0.18, "width": 0.20, "height": 0.18, "label": "Secondary Spot"}
            ],
            image_url="https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80",
            annotated_image_url="https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80",
            treatment_plan={
                "immediate_actions": [
                    "Isolate plant from tomato patch",
                    "Prune affected lower leaves immediately",
                    "Apply copper octanoate organic fungicide spray"
                ],
                "organic_remedy": "Apply copper octanoate or copper sulfate organic fungicides every 7 days.",
                "chemical_option": "Spray Chlorothalonil or Mancozeb systemic fungicide.",
                "watering_adjustment": "Switch to drip irrigation immediately.",
                "preventive_care": ["Prune lower leaves 12 inches from soil", "Apply straw mulch around base"]
            },
            recovery_status="Treating",
            recovery_log=[
                {"date": "2026-07-20", "status": "Diagnosed", "photo_url": "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80", "notes": "Initial diagnosis generated by AI."},
                {"date": "2026-07-23", "status": "Treating", "photo_url": "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80", "notes": "Applied copper spray. Reduced watering frequency."}
            ],
            notes="Observed brown spots after 2 days of heavy summer rain."
        )
        session.add(sample_scan)

        # 5. Seed Community Posts
        post1 = CommunityPost(
            id="post_1",
            author_id=demo_user.id,
            title="Saved my Monstera from Severe Root Rot using 3% Hydrogen Peroxide!",
            content="I noticed yellowing bottom leaves even though the soil was wet. Unpotted it, pruned black squishy roots, and dipped in 3% H2O2 dilution. Fast forward 3 weeks, look at the fresh new fenestrated leaf coming through!",
            plant_tag="Monstera Deliciosa",
            image_url="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80",
            upvotes=42
        )
        session.add(post1)

        comment1 = CommunityComment(
            id="cmt_1",
            post_id=post1.id,
            author_name="Botanist Claire",
            author_avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
            content="Hydrogen peroxide is a lifesaver for anaerobic root rot! Glad to see it recovered so well!"
        )
        session.add(comment1)

        await session.commit()
        print("Database successfully populated with rich botanical sample data!")

if __name__ == "__main__":
    asyncio.run(seed_database())
