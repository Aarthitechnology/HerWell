// HerWell activity library. Media URLs are supplied by source datasets, not independently verified.
// Duration is suggested session time in minutes, not a continuous pose hold.
// Advanced and equipment-based activities should not be automatically recommended to beginners.
// Conservative metadata review; classifications are estimates, not clinical validation.
export const wellnessActivities = [
  {
    "id": "easy-pose",
    "name": "Easy Pose",
    "sanskritName": "Sukhasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Encourages a tall, comfortable seated posture",
      "Gently opens the hips and ankles",
      "Provides a calm position for breathing or meditation"
    ],
    "instructions": [
      "Sit on your mat with your legs extended in front of you.",
      "Cross your shins and let each foot rest under the opposite knee.",
      "Sit on a folded blanket if your knees rise above your hips.",
      "Lengthen your spine and let your shoulders soften away from your ears.",
      "Rest your hands on your knees and breathe slowly for the full time, switching the cross of your legs halfway."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=zLvJD7iKVhw",
    "videoTitle": "Sukhasana (The Easy Pose) - Yoga With Adriene",
    "targetAreas": [
      "Hips",
      "Spine"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Sit on a cushion or blanket if your hips or knees feel tight.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "half-lotus-pose",
    "imageUrl": null,
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "mountain-pose",
    "name": "Mountain Pose",
    "sanskritName": "Tadasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Builds awareness of standing posture",
      "Strengthens the legs and feet",
      "Prepares the body for other standing poses"
    ],
    "instructions": [
      "Stand with your feet hip-width apart and weight evenly spread across both feet.",
      "Soften your knees slightly and lift your kneecaps gently.",
      "Lengthen your tailbone down and draw your lower belly in lightly.",
      "Roll your shoulders back and let your arms hang with palms facing forward.",
      "Lengthen the back of your neck and breathe steadily."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=NYhH8Gr35cI",
    "videoTitle": "Mountain Pose (Tadasana) - Yoga With Adriene",
    "targetAreas": [
      "Full Body",
      "Legs",
      "Posture"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep your knees soft rather than locked.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "warrior-i",
    "imageUrl": null,
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "child-pose",
    "name": "Child's Pose",
    "sanskritName": "Balasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Gently stretches the back, hips and thighs",
      "Offers a calm place to rest between poses",
      "Encourages slow, relaxed breathing"
    ],
    "instructions": [
      "Kneel on your mat with your big toes touching and knees apart.",
      "Sit your hips back towards your heels.",
      "Fold forward and rest your forehead on the mat or a cushion.",
      "Stretch your arms forward or rest them alongside your body.",
      "Breathe slowly into your back and stay as long as it feels comfortable."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=eqVMAPM00DM",
    "videoTitle": "Extended Child's Pose - Yoga With Adriene",
    "targetAreas": [
      "Back",
      "Hips",
      "Shoulders"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Place a pillow between your thighs and calves if your hips do not reach your heels.",
      "Skip or modify if you have knee discomfort.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483079/yoga-api/10_wzpo85.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "cat-cow",
    "name": "Cat-Cow Pose",
    "sanskritName": "Marjaryasana-Bitilasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Gently mobilises the spine",
      "Links breath with movement",
      "Eases stiffness from sitting"
    ],
    "instructions": [
      "Come onto hands and knees with wrists under shoulders and knees under hips.",
      "Inhale, drop your belly and lift your chest and tailbone gently (Cow).",
      "Exhale, round your back and tuck your chin and tailbone (Cat).",
      "Move slowly with your breath, one movement per breath.",
      "Repeat for 8 to 10 rounds, then return to a neutral spine."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=y39PrKY_4JM",
    "videoTitle": "Cat-Cow Yoga Pose - Yoga With Adriene",
    "targetAreas": [
      "Spine",
      "Neck",
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Pad your knees with a folded blanket if they feel sore.",
      "Keep the movements small if your wrists are uncomfortable.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "downward-facing-dog",
    "imageUrl": null,
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "corpse-pose",
    "name": "Corpse Pose",
    "sanskritName": "Savasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Promotes deep relaxation",
      "Helps the body settle after movement",
      "Supports stress management"
    ],
    "instructions": [
      "Lie on your back with your legs comfortably apart.",
      "Let your arms rest slightly away from your body with palms up.",
      "Close your eyes and let your feet fall outward.",
      "Release any effort in your jaw, shoulders and hands.",
      "Breathe naturally and stay still for the full time, then roll to one side before sitting up."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=eSeRjoolN2A",
    "videoTitle": "Corpse Pose - Yoga With Adriene",
    "targetAreas": [
      "Full Body"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Place a pillow under your knees or head if lying flat is uncomfortable.",
      "Cover yourself with a blanket to stay warm.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "yoga-nidra",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483078/yoga-api/11_dczyrp.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "legs-up-the-wall",
    "name": "Legs-Up-the-Wall Pose",
    "sanskritName": "Viparita Karani",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 8,
    "benefits": [
      "Relaxes tired legs and feet",
      "Gently releases the lower back",
      "Encourages a calm, restful state"
    ],
    "instructions": [
      "Sit sideways next to a wall with one hip touching it.",
      "Swing your legs up the wall as you lie back.",
      "Shuffle closer so your hips are near or against the wall.",
      "Rest your arms by your sides and close your eyes.",
      "Breathe slowly, then bend your knees and roll to one side to come out."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Lower Back"
    ],
    "equipment": [
      "Yoga Mat",
      "Wall"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Avoid if this position feels uncomfortable, including during your period.",
      "Come out slowly to avoid lightheadedness.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "shoulderstand",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Legs-Up-the-Wall+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "downward-facing-dog",
    "name": "Downward-Facing Dog",
    "sanskritName": "Adho Mukha Svanasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Stretches the back of the legs and shoulders",
      "Builds upper-body endurance",
      "Lengthens the spine"
    ],
    "instructions": [
      "Start on hands and knees with hands shoulder-width apart.",
      "Tuck your toes and lift your hips up and back.",
      "Keep your knees bent and press your hands into the mat.",
      "Lengthen your spine and let your head hang between your arms.",
      "Hold for 5 breaths, then lower your knees to rest."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=j97SSGsnCAQ",
    "videoTitle": "Downward Dog - Downward Facing Dog Yoga Pose",
    "targetAreas": [
      "Hamstrings",
      "Shoulders",
      "Calves",
      "Back"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep your knees bent if your hamstrings are tight.",
      "Take care if your wrists are sore; rest in Child's Pose when needed.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "cat-cow",
    "harderAlternative": "dolphin-pose",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483081/yoga-api/15_vkviqn.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "bridge-pose",
    "name": "Bridge Pose",
    "sanskritName": "Setu Bandhasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Strengthens the glutes and back of the legs",
      "Opens the chest and front of the hips",
      "Builds supportive lower-back strength"
    ],
    "instructions": [
      "Lie on your back with knees bent and feet hip-width apart.",
      "Place your arms by your sides, palms down.",
      "Press through your feet and lift your hips.",
      "Keep your thighs parallel and your neck relaxed.",
      "Hold for 3 to 5 breaths, then lower down slowly one vertebra at a time."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=NnbvPeAIhmA",
    "videoTitle": "Bridge Pose - Yoga With Adriene",
    "targetAreas": [
      "Glutes",
      "Back",
      "Hips"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Do not turn your head while your hips are lifted.",
      "Lift only as high as feels comfortable for your back.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "wheel-pose",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483074/yoga-api/4_qq6nxw.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "cobra-pose",
    "name": "Cobra Pose",
    "sanskritName": "Bhujangasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Strengthens the muscles along the spine",
      "Opens the chest",
      "Improves posture awareness"
    ],
    "instructions": [
      "Lie on your stomach with legs extended and the tops of your feet on the mat.",
      "Place your hands under your shoulders with elbows close to your body.",
      "Press into your hands and lift your chest slightly.",
      "Keep your pelvis grounded and your shoulders away from your ears.",
      "Hold for 3 to 5 breaths, then lower down slowly."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=n6jrC6WeF84",
    "videoTitle": "Cobra Pose - Yoga With Adriene",
    "targetAreas": [
      "Back",
      "Chest",
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep the lift small if you feel pinching in your lower back.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "sphinx-pose",
    "harderAlternative": "upward-facing-dog",
    "imageUrl": null,
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "sphinx-pose",
    "name": "Sphinx Pose",
    "sanskritName": "Salamba Bhujangasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Gently strengthens the back",
      "Opens the chest softly",
      "Offers a mild backbend with support"
    ],
    "instructions": [
      "Lie on your stomach with legs extended.",
      "Place your forearms on the mat with elbows under shoulders.",
      "Press your forearms down and lift your chest.",
      "Keep your neck long and look forward.",
      "Breathe slowly for 5 to 8 breaths, then lower down."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Back",
      "Chest"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Slide your elbows slightly forward to reduce the backbend.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "cobra-pose",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483092/yoga-api/35_dytwvz.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Sphinx+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "seated-forward-fold",
    "name": "Seated Forward Fold",
    "sanskritName": "Paschimottanasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Stretches the back of the legs and spine",
      "Encourages a calm, quiet mind",
      "Supports flexibility over time"
    ],
    "instructions": [
      "Sit with your legs extended and feet flexed.",
      "Inhale and lengthen your spine upward.",
      "Exhale and hinge forward from your hips.",
      "Rest your hands on your legs, shins or feet.",
      "Breathe slowly and hold for 5 to 8 breaths."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=g7Uhp5tphAs",
    "videoTitle": "Forward Fold Yoga Pose - Yoga With Adriene",
    "targetAreas": [
      "Hamstrings",
      "Back"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Bend your knees or sit on a cushion if your hamstrings are tight.",
      "Do not round forward by force.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483091/yoga-api/30_gumpl3.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "tree-pose",
    "name": "Tree Pose",
    "sanskritName": "Vrksasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Improves balance and focus",
      "Strengthens the standing leg and ankle",
      "Builds steadiness and concentration"
    ],
    "instructions": [
      "Stand tall in Mountain Pose near a wall for support.",
      "Shift your weight onto one foot.",
      "Place the other foot on your calf or inner thigh, never on the knee.",
      "Bring your palms together at your chest.",
      "Hold for 5 breaths, then switch sides."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=yVE4XXFFO70",
    "videoTitle": "Tree Pose (Vrksasana) - Yoga With Adriene",
    "targetAreas": [
      "Legs",
      "Core",
      "Balance"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep your foot below the knee joint.",
      "Rest a hand on a wall or chair when you need support.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "eagle-pose",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483094/yoga-api/41_veknug.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "warrior-i",
    "name": "Warrior I",
    "sanskritName": "Virabhadrasana I",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Strengthens the legs",
      "Opens the hips and chest",
      "Builds stamina and focus"
    ],
    "instructions": [
      "Stand in Mountain Pose, then step one foot back about a leg's length.",
      "Turn your back foot out slightly and square your hips forward.",
      "Bend your front knee over the ankle.",
      "Raise your arms overhead with relaxed shoulders.",
      "Hold for 4 to 5 breaths, then switch sides."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=5rT--p_cLOc",
    "videoTitle": "Warrior One Yoga Pose - Yoga With Adriene",
    "targetAreas": [
      "Legs",
      "Hips",
      "Shoulders"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Shorten your stance if you feel unsteady.",
      "Keep your front knee in line with your toes.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "mountain-pose",
    "harderAlternative": "warrior-ii",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483096/yoga-api/44_dqeayo.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "warrior-ii",
    "name": "Warrior II",
    "sanskritName": "Virabhadrasana II",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Strengthens the thighs and hips",
      "Builds endurance and focus",
      "Opens the hips and chest"
    ],
    "instructions": [
      "Stand with your feet wide apart.",
      "Turn your front foot out and your back foot slightly in.",
      "Bend your front knee over the ankle.",
      "Extend your arms at shoulder height, palms down.",
      "Gaze over your front hand, hold for 4 to 5 breaths, then switch sides."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=4Ejz7IgODlU",
    "videoTitle": "Warrior 2 Yoga Pose - Yoga With Adriene",
    "targetAreas": [
      "Legs",
      "Hips",
      "Shoulders"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Reduce the knee bend if your thighs tire quickly.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "warrior-i",
    "harderAlternative": "triangle-pose",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483096/yoga-api/45_ehimr1.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "reclined-bound-angle",
    "name": "Reclined Bound Angle Pose",
    "sanskritName": "Supta Baddha Konasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 6,
    "benefits": [
      "Gently opens the hips and inner thighs",
      "Promotes deep relaxation",
      "Offers a comfortable restorative position"
    ],
    "instructions": [
      "Lie on your back and bend your knees.",
      "Bring the soles of your feet together and let your knees fall open.",
      "Support your knees with cushions if they feel strained.",
      "Rest your arms by your sides.",
      "Breathe slowly and stay for 3 to 6 minutes."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Hips",
      "Inner Thighs"
    ],
    "equipment": [
      "Yoga Mat",
      "Cushions (optional)"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Support the knees with cushions to avoid overstretching.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "bound-angle-pose",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Reclined+Bound+Angle+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "bound-angle-pose",
    "name": "Bound Angle Pose",
    "sanskritName": "Baddha Konasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Stretches the inner thighs and hips",
      "Encourages upright posture",
      "Supports hip flexibility"
    ],
    "instructions": [
      "Sit tall with the soles of your feet together.",
      "Hold your feet or ankles gently.",
      "Sit on a folded blanket if your hips feel tight.",
      "Lengthen your spine and relax your shoulders.",
      "Breathe steadily for 5 to 8 breaths, optionally folding forward slightly."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=B6tb4TncKhY",
    "videoTitle": "Bound Angle Pose - Yoga With Adriene",
    "targetAreas": [
      "Hips",
      "Inner Thighs"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Do not press your knees down with force.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "reclined-bound-angle",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483074/yoga-api/5_i64gif.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "happy-baby-pose",
    "name": "Happy Baby Pose",
    "sanskritName": "Ananda Balasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Gently opens the hips",
      "Releases tension in the lower back",
      "Feels playful and relaxing"
    ],
    "instructions": [
      "Lie on your back and bring your knees towards your chest.",
      "Hold the outsides of your feet or your shins.",
      "Open your knees wider than your torso.",
      "Keep your tailbone heavy on the mat.",
      "Rock gently from side to side and breathe for 5 to 8 breaths."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Hips",
      "Lower Back",
      "Inner Thighs"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Hold behind your thighs if reaching your feet strains your neck or back.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Happy+Baby+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "reclined-spinal-twist",
    "name": "Reclined Spinal Twist",
    "sanskritName": "Supta Matsyendrasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Gently releases spinal tension",
      "Stretches the hips and outer thighs",
      "Helps the body unwind"
    ],
    "instructions": [
      "Lie on your back and hug both knees to your chest.",
      "Extend your arms out to the sides in a T shape.",
      "Lower both knees to one side.",
      "Keep both shoulders heavy on the mat.",
      "Breathe for 5 to 8 breaths, then switch sides."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=mKC3IeldPOc",
    "videoTitle": "Reclined Twist Yoga Pose - Yoga With Adriene",
    "targetAreas": [
      "Spine",
      "Hips",
      "Lower Back"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Support your knees on a pillow if they do not reach the mat.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "seated-spinal-twist",
    "imageUrl": null,
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "knees-to-chest-pose",
    "name": "Knees-to-Chest Pose",
    "sanskritName": "Apanasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Softly stretches the lower back",
      "Releases hip tension",
      "Promotes relaxation after movement"
    ],
    "instructions": [
      "Lie on your back with your legs extended.",
      "Bring both knees towards your chest.",
      "Wrap your arms around your shins.",
      "Keep your head and shoulders relaxed on the mat.",
      "Breathe slowly, or rock gently side to side, for 5 to 8 breaths."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Lower Back",
      "Hips"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Hug one knee at a time if both is uncomfortable.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Knees-to-Chest+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "alternate-nostril-breathing",
    "name": "Alternate Nostril Breathing",
    "sanskritName": "Nadi Shodhana Pranayama",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Encourages slow, steady breathing",
      "Helps calm the mind",
      "Supports focus and stress management"
    ],
    "instructions": [
      "Sit comfortably with a tall spine.",
      "Rest your left hand on your knee.",
      "Close your right nostril with your thumb and inhale through the left.",
      "Close the left with your ring finger, release the right and exhale through it.",
      "Inhale through the right, switch, and exhale through the left, continuing for 5 minutes."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Lungs",
      "Mind"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Breathe gently without strain and avoid holding your breath.",
      "Return to normal breathing if you feel lightheaded.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "three-part-breath",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Alternate+Nostril+Breathing+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "three-part-breath",
    "name": "Three-Part Breath",
    "sanskritName": "Dirga Pranayama",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Teaches slow, full breathing",
      "Encourages relaxation",
      "Builds body awareness"
    ],
    "instructions": [
      "Sit or lie down comfortably.",
      "Place one hand on your belly and one on your chest.",
      "Inhale and fill your belly first, then ribs, then chest.",
      "Exhale slowly from chest, ribs, then belly.",
      "Continue for 5 minutes at an unforced pace."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Lungs",
      "Diaphragm"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Never force the breath; keep it smooth and easy.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "alternate-nostril-breathing",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Three-Part+Breath+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "bee-breath",
    "name": "Bee Breath",
    "sanskritName": "Bhramari Pranayama",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Offers a soothing humming focus",
      "Encourages slow exhalations",
      "Helps with winding down"
    ],
    "instructions": [
      "Sit comfortably with a tall spine.",
      "Take a slow breath in through your nose.",
      "Close your lips gently and keep your teeth slightly apart.",
      "Exhale with a soft humming sound like a bee.",
      "Repeat for 6 to 8 rounds, then rest quietly."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Mind",
      "Lungs"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Keep the hum gentle and stop if you feel dizzy.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Bee+Breath+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "low-lunge",
    "name": "Low Lunge",
    "sanskritName": "Anjaneyasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Stretches the front of the hips and thighs",
      "Strengthens the front leg",
      "Counteracts long periods of sitting"
    ],
    "instructions": [
      "Start in Downward Dog or on hands and knees.",
      "Step one foot between your hands.",
      "Lower your back knee onto the mat, using padding if needed.",
      "Lift your torso, hands on your front thigh or overhead.",
      "Hold for 5 breaths and switch sides."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=OfJl_jhJcWw",
    "videoTitle": "Runner's Lunge - Foundations of Yoga",
    "targetAreas": [
      "Hip Flexors",
      "Thighs"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Pad your back knee for comfort.",
      "Keep your front knee over your ankle.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "pigeon-pose",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483086/yoga-api/23_k2jccj.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "thread-the-needle",
    "name": "Thread the Needle Pose",
    "sanskritName": "Parsva Balasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Gently stretches the shoulders and upper back",
      "Releases neck tension",
      "Feels soothing after desk work"
    ],
    "instructions": [
      "Start on hands and knees.",
      "Slide your right arm under your left arm, palm facing up.",
      "Lower your right shoulder and the side of your head to the mat.",
      "Keep your hips over your knees.",
      "Breathe for 5 to 8 breaths, then switch sides."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Shoulders",
      "Upper Back",
      "Neck"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Rest a pillow under your head if you cannot reach the mat.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Thread+the+Needle+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "wide-legged-forward-fold",
    "name": "Wide-Legged Forward Fold",
    "sanskritName": "Prasarita Padottanasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Stretches the legs and lower back",
      "Encourages calm, grounded breathing",
      "Gently lengthens the spine"
    ],
    "instructions": [
      "Stand with your feet 3 to 4 feet apart and toes slightly turned in.",
      "Place your hands on your hips and lengthen your spine.",
      "Hinge forward from your hips with a long back.",
      "Place your hands on the mat or on blocks.",
      "Bend your knees as needed and hold for 5 breaths, then rise slowly."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=F7you4Sw1o0",
    "videoTitle": "Standing Wide-Legged Forward Fold - Yoga With Adriene",
    "targetAreas": [
      "Hamstrings",
      "Inner Thighs",
      "Back"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Rise slowly to avoid lightheadedness.",
      "Keep a micro-bend in your knees.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "locust-pose",
    "name": "Locust Pose",
    "sanskritName": "Salabhasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Strengthens the back and glutes",
      "Improves posture",
      "Builds gentle spinal strength"
    ],
    "instructions": [
      "Lie on your stomach with arms by your sides and forehead resting on the mat.",
      "Press the tops of your feet into the mat.",
      "Inhale and lift your head, chest and arms slightly.",
      "Keep your neck long and gaze down.",
      "Hold for 3 breaths, lower, and repeat 3 times."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=0kxczNm1xF4",
    "videoTitle": "Locust Pose - Foundations of Yoga",
    "targetAreas": [
      "Back",
      "Glutes",
      "Hamstrings"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Lift only as high as feels comfortable for your lower back.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "camel-pose",
    "imageUrl": null,
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-nidra",
    "name": "Yoga Nidra",
    "sanskritName": "Yoga Nidra",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 15,
    "benefits": [
      "Guides the body into deep relaxation",
      "Supports stress management",
      "Encourages restful, mindful awareness"
    ],
    "instructions": [
      "Lie on your back in a quiet, comfortable space and cover yourself if you feel cool.",
      "Close your eyes and take several slow breaths.",
      "Mentally scan your body from toes to head, relaxing each area.",
      "Stay aware of your breath without changing it.",
      "Rest in stillness, then wiggle fingers and toes and roll to one side to finish."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Full Body",
      "Mind"
    ],
    "equipment": [
      "Yoga Mat",
      "Blanket (optional)"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Practise somewhere you will not be disturbed.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "corpse-pose",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Yoga+Nidra+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "triangle-pose",
    "name": "Triangle Pose",
    "sanskritName": "Utthita Trikonasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 4,
    "benefits": [
      "Stretches the legs and sides of the torso",
      "Improves hip mobility",
      "Builds standing strength"
    ],
    "instructions": [
      "Stand with your feet wide apart and turn your front foot out.",
      "Extend your arms at shoulder height.",
      "Reach forward and hinge at your front hip.",
      "Rest your lower hand on your shin, ankle or a block and lift your top arm.",
      "Hold for 5 breaths, then switch sides."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=upFYlxZHif0",
    "videoTitle": "Triangle Pose (Trikonasana) - Foundations of Yoga",
    "targetAreas": [
      "Hamstrings",
      "Hips",
      "Sides of Torso"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Rest your hand on your shin or a block instead of the floor.",
      "Keep your front knee soft.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "warrior-ii",
    "harderAlternative": "half-moon-pose",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483096/yoga-api/42_jawxqw.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "chair-pose",
    "name": "Chair Pose",
    "sanskritName": "Utkatasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Strengthens the legs and glutes",
      "Builds lower-body endurance",
      "Engages the core"
    ],
    "instructions": [
      "Stand with your feet together or hip-width apart.",
      "Bend your knees and sit your hips back as if sitting on a chair.",
      "Raise your arms alongside your ears.",
      "Keep your weight in your heels and your chest lifted.",
      "Hold for 5 breaths, then stand tall."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=ySafTekJ3Ls",
    "videoTitle": "Chair Pose (Utkatasana) - Yoga With Adriene",
    "targetAreas": [
      "Thighs",
      "Glutes",
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Reduce the depth of the squat if your knees feel strained.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483078/yoga-api/9_ewvoun.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "garland-pose",
    "name": "Garland Pose",
    "sanskritName": "Malasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Opens the hips and groin",
      "Improves ankle mobility",
      "Builds comfort in a deep squat"
    ],
    "instructions": [
      "Stand with your feet slightly wider than hip-width apart.",
      "Turn your toes slightly outward.",
      "Lower into a deep squat, using a folded blanket under your heels if needed.",
      "Bring your palms together at your chest and press your elbows into your knees.",
      "Lengthen your spine and breathe for 5 breaths."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=IXpJEqssze8",
    "videoTitle": "Garland Pose - Foundations of Yoga",
    "targetAreas": [
      "Hips",
      "Ankles",
      "Lower Back"
    ],
    "equipment": [
      "Yoga Mat",
      "Folded Blanket (optional)"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Sit on a block or cushion if you cannot squat fully.",
      "Skip if you have knee pain.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "crow-pose",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483093/yoga-api/37_moh7ii.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "seated-spinal-twist",
    "name": "Seated Spinal Twist",
    "sanskritName": "Ardha Matsyendrasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 4,
    "benefits": [
      "Improves spinal mobility",
      "Stretches the hips and outer thighs",
      "Encourages upright posture"
    ],
    "instructions": [
      "Sit with your legs extended and bend your right knee.",
      "Place your right foot outside your left thigh.",
      "Inhale to lengthen your spine.",
      "Exhale and twist to the right, using your left elbow against your right knee.",
      "Hold for 5 breaths, then switch sides."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Spine",
      "Hips",
      "Shoulders"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Twist from the middle of your back, not your neck.",
      "Use a gentler twist if you feel pinching.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "reclined-spinal-twist",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483091/yoga-api/32_hafoa0.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Seated+Spinal+Twist+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "camel-pose",
    "name": "Camel Pose",
    "sanskritName": "Ustrasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Opens the chest and front of the body",
      "Strengthens the back and shoulders",
      "Improves spinal flexibility"
    ],
    "instructions": [
      "Kneel with your knees hip-width apart and place your hands on your lower back.",
      "Draw your elbows towards each other and lift your chest.",
      "Press your hips forward over your knees.",
      "Keep your neck long and look slightly up.",
      "Hold for 3 breaths, then return to upright with your hands on your hips."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Chest",
      "Front of Hips",
      "Spine"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep your hands on your lower back if reaching your heels strains your back.",
      "Avoid dropping your head back if you feel dizzy.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "locust-pose",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483075/yoga-api/6_ri1w0e.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Camel+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "boat-pose",
    "name": "Boat Pose",
    "sanskritName": "Navasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Strengthens the core",
      "Builds hip flexor strength",
      "Improves balance and posture"
    ],
    "instructions": [
      "Sit with your knees bent and feet flat.",
      "Lean back slightly while keeping your spine long.",
      "Lift your feet so your shins are parallel to the floor.",
      "Reach your arms forward.",
      "Hold for 3 to 5 breaths, then rest and repeat."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Core",
      "Hip Flexors"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep your feet on the floor or hold behind your knees if your back rounds.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "dead-bug",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483071/yoga-api/1_txmirf.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Boat+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "plank-pose",
    "name": "Plank Pose",
    "sanskritName": "Phalakasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 2,
    "benefits": [
      "Strengthens the core, arms and shoulders",
      "Builds overall stability",
      "Supports good posture"
    ],
    "instructions": [
      "Start on hands and knees.",
      "Place your hands under your shoulders.",
      "Step your feet back into a long line from head to heels.",
      "Draw your belly in lightly and keep your hips level.",
      "Hold for 20 to 30 seconds and rest in Child's Pose."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=6qg3r4zZE_k",
    "videoTitle": "Plank Pose - Yoga With Adriene",
    "targetAreas": [
      "Core",
      "Shoulders",
      "Arms"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Drop to your knees to keep your back comfortable.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "knee-plank",
    "harderAlternative": "side-plank",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483088/yoga-api/26_mxkzlo.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "side-plank",
    "name": "Side Plank",
    "sanskritName": "Vasisthasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 2,
    "benefits": [
      "Strengthens the sides of the core",
      "Builds shoulder stability",
      "Improves balance"
    ],
    "instructions": [
      "Start in Plank Pose or on your knees.",
      "Shift your weight onto your right hand and roll onto the outer edge of your right foot.",
      "Stack or stagger your feet.",
      "Lift your hips and reach your left arm up.",
      "Hold for 15 to 20 seconds and switch sides."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=dFCrqn0RzJA",
    "videoTitle": "Side Plank Pose - Yoga With Adriene",
    "targetAreas": [
      "Core",
      "Shoulders",
      "Obliques"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Lower your bottom knee to the mat if you feel unstable.",
      "Avoid if your wrist or shoulder is sore.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "plank-pose",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483093/yoga-api/34_qle5tp.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "pigeon-pose",
    "name": "Pigeon Pose",
    "sanskritName": "Eka Pada Rajakapotasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Deeply stretches the hips and glutes",
      "Releases tension after sitting",
      "Improves hip mobility"
    ],
    "instructions": [
      "Start in Downward Dog or on hands and knees.",
      "Bring your right knee forward behind your right wrist.",
      "Slide your left leg back along the mat.",
      "Support your hips with a cushion and lengthen your spine.",
      "Fold forward if comfortable, hold for 5 to 8 breaths, then switch."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=0_zPqA65Nok",
    "videoTitle": "Pigeon Pose - Yoga With Adriene",
    "targetAreas": [
      "Hips",
      "Glutes"
    ],
    "equipment": [
      "Yoga Mat",
      "Cushion (optional)"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a cushion under the hip if it does not reach the floor.",
      "Skip if you feel knee pain.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "low-lunge",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483087/yoga-api/25_rssro9.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "half-lotus-pose",
    "name": "Half Lotus Pose",
    "sanskritName": "Ardha Padmasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 4,
    "benefits": [
      "Opens the hips",
      "Encourages a stable seated posture",
      "Supports meditation practice"
    ],
    "instructions": [
      "Sit tall in Easy Pose on a cushion.",
      "Lift your right foot and place it on top of your left thigh.",
      "Keep your left shin in front of you.",
      "Let your knee relax towards the floor, without forcing.",
      "Hold for 1 to 2 minutes, then switch the legs."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Hips",
      "Knees",
      "Ankles"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Only practise if your hips are open enough; stay in Easy Pose otherwise.",
      "Never force your knee or ankle.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "easy-pose",
    "harderAlternative": "full-lotus-pose",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Half+Lotus+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "eagle-pose",
    "name": "Eagle Pose",
    "sanskritName": "Garudasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Improves balance",
      "Stretches the shoulders and upper back",
      "Strengthens the standing leg"
    ],
    "instructions": [
      "Stand in Mountain Pose with soft knees.",
      "Cross your right thigh over your left.",
      "Hook your right foot behind your left calf if possible.",
      "Wrap your arms, right elbow under left, and hold the position.",
      "Hold for 5 breaths and switch sides."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Shoulders",
      "Balance"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep your toes on the floor if hooking the foot feels unstable.",
      "Practise near a wall for support.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "tree-pose",
    "harderAlternative": "dancer-pose",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483081/yoga-api/16_g7ueht.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Eagle+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "half-moon-pose",
    "name": "Half Moon Pose",
    "sanskritName": "Ardha Chandrasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Improves balance",
      "Strengthens the standing leg and hips",
      "Stretches the hamstrings"
    ],
    "instructions": [
      "Start in Triangle Pose.",
      "Bend your front knee and place your hand on a block ahead.",
      "Shift your weight to the front leg.",
      "Lift your back leg to hip height.",
      "Open your chest and hold for 3 breaths, then switch sides."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=EriPRTk1ly0",
    "videoTitle": "Half Moon Pose - Foundations of Yoga",
    "targetAreas": [
      "Legs",
      "Hips",
      "Core",
      "Balance"
    ],
    "equipment": [
      "Yoga Mat",
      "Yoga Block (optional)"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a block and practise near a wall for support.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "triangle-pose",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483085/yoga-api/21_etedlp.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "upward-facing-dog",
    "name": "Upward-Facing Dog",
    "sanskritName": "Urdhva Mukha Svanasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Strengthens the arms and back",
      "Opens the chest",
      "Builds control for flowing sequences"
    ],
    "instructions": [
      "Lie on your stomach with your hands beside your ribs.",
      "Press into your hands and straighten your arms.",
      "Lift your chest and your thighs off the mat.",
      "Keep your shoulders down and neck long.",
      "Hold for 3 breaths, then lower or move into Downward Dog."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Chest",
      "Back",
      "Arms"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep your thighs on the floor if your back feels pinched (Cobra instead).",
      "Take care with sore wrists.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "cobra-pose",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483096/yoga-api/43_m3nxjk.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Upward-Facing+Dog+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "dolphin-pose",
    "name": "Dolphin Pose",
    "sanskritName": "Ardha Pincha Mayurasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Strengthens the shoulders and upper body",
      "Stretches the hamstrings and back",
      "Builds strength for inversions"
    ],
    "instructions": [
      "Start on hands and knees and lower onto your forearms.",
      "Keep your elbows under your shoulders.",
      "Tuck your toes and lift your hips.",
      "Walk your feet in slightly and press your forearms down.",
      "Hold for 5 breaths, then lower to rest."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Shoulders",
      "Hamstrings",
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep your knees bent if your shoulders tire quickly.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "downward-facing-dog",
    "harderAlternative": "headstand",
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483080/yoga-api/14_k9lr9a.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Dolphin+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "sun-salutation",
    "name": "Sun Salutation",
    "sanskritName": "Surya Namaskar",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 10,
    "benefits": [
      "Warms up the whole body",
      "Links breath with movement",
      "Builds strength and mobility together"
    ],
    "instructions": [
      "Stand in Mountain Pose and raise your arms overhead.",
      "Fold forward, step back to Plank, and lower with control.",
      "Move into Cobra or Upward Dog, then Downward Dog.",
      "Step or jump forward and fold, then rise with a long spine.",
      "Repeat 4 to 6 rounds at a slow, steady pace."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Full Body"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Step back and forward instead of jumping.",
      "Keep a slow pace and skip any pose that feels too much.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Sun+Salutation+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "fish-pose",
    "name": "Fish Pose",
    "sanskritName": "Matsyasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Opens the chest and front of the shoulders",
      "Gently arches the upper back",
      "Counteracts rounded posture"
    ],
    "instructions": [
      "Lie on your back with legs extended.",
      "Slide your hands under your hips, palms down.",
      "Press into your forearms and lift your chest.",
      "Rest the crown of your head lightly on the mat or keep it lifted.",
      "Hold for 5 breaths, then lower and hug your knees."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Chest",
      "Upper Back",
      "Neck"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep your head lifted, without weight on it, if your neck feels uncomfortable.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Fish+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "shoulderstand",
    "name": "Supported Shoulderstand",
    "sanskritName": "Salamba Sarvangasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Builds shoulder and core strength",
      "Develops body control",
      "Changes perspective with a gentle inversion"
    ],
    "instructions": [
      "Place 2 folded blankets under your shoulders.",
      "Lie back and lift your legs overhead.",
      "Support your lower back with your hands.",
      "Slowly lift your legs towards the ceiling.",
      "Hold for 5 to 10 breaths, then lower slowly with control."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Shoulders",
      "Core",
      "Upper Back"
    ],
    "equipment": [
      "Yoga Mat",
      "Folded Blankets"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Not for beginners; learn with a qualified teacher.",
      "Avoid if you feel any neck discomfort, and skip it if you prefer during your period.",
      "Never turn your head while inverted.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "legs-up-the-wall",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483091/yoga-api/33_r7motl.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Supported+Shoulderstand+Yoga+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "wheel-pose",
    "name": "Wheel Pose",
    "sanskritName": "Urdhva Dhanurasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 2,
    "benefits": [
      "Builds strength in the arms, legs and back",
      "Deeply opens the chest",
      "Improves spinal flexibility"
    ],
    "instructions": [
      "Lie on your back with knees bent and feet near your hips.",
      "Place your hands beside your ears with fingers towards your shoulders.",
      "Press into your hands and feet and lift your hips.",
      "Straighten your arms as much as comfortable.",
      "Hold for 2 to 3 breaths, then lower slowly with your chin tucked."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Back",
      "Shoulders",
      "Chest",
      "Legs"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Warm up well and master Bridge Pose first.",
      "Avoid if you have wrist, shoulder or back discomfort.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "bridge-pose",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483097/yoga-api/47_w2jsof.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Wheel+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "headstand",
    "name": "Supported Headstand",
    "sanskritName": "Salamba Sirsasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Builds shoulder and core strength",
      "Develops balance and control",
      "Encourages focus"
    ],
    "instructions": [
      "Kneel and interlace your fingers, forearms on the mat.",
      "Place the crown of your head gently on the mat.",
      "Lift your hips into a Dolphin shape.",
      "Walk your feet in and lift your legs slowly, near a wall.",
      "Hold briefly, then lower with control and rest in Child's Pose."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Shoulders",
      "Core",
      "Arms"
    ],
    "equipment": [
      "Yoga Mat",
      "Wall"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Not for beginners; learn with a qualified teacher near a wall.",
      "Avoid if you have neck, eye or blood pressure concerns.",
      "Skip it if you prefer during your period.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "dolphin-pose",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Supported+Headstand+Yoga+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "crow-pose",
    "name": "Crow Pose",
    "sanskritName": "Bakasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 2,
    "benefits": [
      "Builds arm and core strength",
      "Improves balance and focus",
      "Builds confidence"
    ],
    "instructions": [
      "Squat in Garland Pose with hands flat on the mat.",
      "Place your knees on your upper arms.",
      "Lean forward, shifting your weight into your hands.",
      "Lift one foot, then the other, if comfortable.",
      "Hold for 2 to 3 breaths and lower down with control."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=DgvjvwPGLPY",
    "videoTitle": "Crow Pose - Yoga With Adriene",
    "targetAreas": [
      "Arms",
      "Core",
      "Wrists"
    ],
    "equipment": [
      "Yoga Mat",
      "Cushion"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Place a cushion in front of you in case of a forward fall.",
      "Warm up your wrists first.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "garland-pose",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483083/yoga-api/13_hdjxuz.png",
    "videoType": "youtube",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "full-lotus-pose",
    "name": "Full Lotus Pose",
    "sanskritName": "Padmasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 4,
    "benefits": [
      "Offers a stable seated posture for meditation",
      "Deepens hip flexibility",
      "Encourages stillness"
    ],
    "instructions": [
      "Sit tall and warm up with Easy Pose and Half Lotus.",
      "Place your right foot on top of your left thigh.",
      "Gently bring your left foot onto your right thigh.",
      "Sit tall with your hands on your knees.",
      "Hold for 1 minute, then switch the leg order."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Hips",
      "Knees",
      "Ankles"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Only practise with very open hips; never force your knees.",
      "Return to Half Lotus or Easy Pose if you feel any knee strain.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "half-lotus-pose",
    "harderAlternative": null,
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483091/yoga-api/31_ozseum.png",
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Full+Lotus+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "revolved-triangle",
    "name": "Revolved Triangle Pose",
    "sanskritName": "Parivrtta Trikonasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Stretches the hamstrings and hips",
      "Improves spinal rotation",
      "Builds balance and control"
    ],
    "instructions": [
      "Stand with your feet 3 feet apart, back foot turned slightly out.",
      "Square your hips towards the front.",
      "Hinge forward and place your left hand on a block outside your right foot.",
      "Twist and reach your right arm up.",
      "Hold for 3 to 5 breaths, then switch sides."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Hamstrings",
      "Spine",
      "Hips"
    ],
    "equipment": [
      "Yoga Mat",
      "Yoga Block"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep a block under your hand and bend your front knee slightly.",
      "Skip if the twist feels uncomfortable.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "triangle-pose",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Revolved+Triangle+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "dancer-pose",
    "name": "Dancer Pose",
    "sanskritName": "Natarajasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Improves balance",
      "Opens the hips, chest and shoulders",
      "Builds focus and grace"
    ],
    "instructions": [
      "Stand near a wall in Mountain Pose.",
      "Bend your right knee and hold the inside of your foot.",
      "Reach your left arm forward.",
      "Press your foot into your hand and lean forward slightly.",
      "Hold for 5 breaths, then switch sides."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Hips",
      "Shoulders",
      "Balance"
    ],
    "equipment": [
      "Yoga Mat",
      "Wall"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Practise near a wall for balance.",
      "Keep the lift small if your lower back feels pinched.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "eagle-pose",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Dancer+Pose+Yoga+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "yoga-half-boat",
    "name": "Half Boat",
    "sanskritName": "Ardha Navasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Practises core through controlled movement and posture."
    ],
    "instructions": [
      "From a seated position the hands are gripped around the back of the legs and the knees are bent in a 90 degree angle.",
      "Both legs are pulled in towards the abdomen.",
      "The core is engaged to maintain balance on the sits bones (be sure that the back does not round).",
      "The front of the torso lengthens between the pubis and top of the sternum as the spine extends in both directions reaching up to the sky and rooting down to the earth.",
      "The gaze is forward and Bandhas are engaged."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483073/yoga-api/2_ozh7sv.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Core",
      "Flexibility",
      "Strength"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Half+Boat+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-bow",
    "name": "Bow",
    "sanskritName": "Dhanurasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Practises chest through controlled movement and posture."
    ],
    "instructions": [
      "From a prone position with the abdomen on the earth, the hands grip the ankles (but not the tops of the feet) with knees no wider than the width of your hips.",
      "The heels are lifted away from the buttocks and at the same time the thighs are lifted away from the earth working opposing forces as the heart center, hips and back open.",
      "The gaze is forward."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483072/yoga-api/3_aa0fgk.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Chest",
      "Spine"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Bow+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-cat",
    "name": "Cat",
    "sanskritName": "Marjaryasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Practises core through controlled movement and posture."
    ],
    "instructions": [
      "From box neutral shift some weight to the palms.",
      "The wrists, elbows and shoulders are in one line.",
      "The abdomen is pulled in and up with the spine arched in a strong Cobra spine.",
      "The crown of the head is towards the earth and the neck is relaxed.",
      "The gaze is between the arms towards the belly."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483075/yoga-api/7_a6aspg.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Cat+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-cow",
    "name": "Cow",
    "sanskritName": "Bitilasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Practises chest through controlled movement and posture."
    ],
    "instructions": [
      "From box neutral the ribcage is lifted with a gentle sway in the low back.",
      "The tailbone lifts up into dog tilt.",
      "The eyes are soft and the gaze is to the sky."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483077/yoga-api/8_wi10sn.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Chest",
      "Spine"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Cow+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-crescent-lunge",
    "name": "Crescent Lunge",
    "sanskritName": "Alanasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Practises legs through controlled movement and posture."
    ],
    "instructions": [
      "From mountain pose, on the inhalation bring the hands up and interlace the fingers together.",
      "Exhale, bend to one side, lengthening the opposite of the rib cage and stretch."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483080/yoga-api/12_pv4p1z.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Legs"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Crescent+Lunge+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-extended-hand-to-toe",
    "name": "Extended Hand to Toe",
    "sanskritName": "Utthita Hasta Padangusthasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Practises hips through controlled movement and posture."
    ],
    "instructions": [
      "From mountain.html pose, lift one foot.",
      "Bend forward and catch the toes with the fingers.",
      "Place the other hand on the hip to square the hip towards the front.",
      "Slowly straighten the knee and the torso and open the leg to one side.",
      "Use a strap if necessary.",
      "Gaze towards the front or opposite of the extended leg for balance."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483084/yoga-api/17_l9joyu.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Hips",
      "Legs",
      "Balance"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness.",
      "Practise only with a qualified instructor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Extended+Hand+to+Toe+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "yoga-extended-side-angle",
    "name": "Extended Side Angle",
    "sanskritName": "Utthita Parsvakonasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Practises strength through controlled movement and posture."
    ],
    "instructions": [
      "From warrior II the lower body stays static while the upper body is folded forward at the crease of the hip.",
      "One arm is extended toward the front with the bicep by the ear and the fingers spread wide while the other reaches down to the earth on the inside of the thigh.",
      "The upper torso and the gaze twist up towards the sky."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483083/yoga-api/18_aqufak.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Strength",
      "Legs"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Extended+Side+Angle+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-forearm-stand",
    "name": "Forearm Stand",
    "sanskritName": "Pincha Mayurasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Practises strength through controlled movement and posture."
    ],
    "instructions": [
      "From an inverted position, with the body perpendicular to the earth, the weight of the body is supported on the forearms that are parallel and pressed firmly into the earth.",
      "The palms are flat.",
      "The knuckles are evenly pressed into the earth.",
      "The fingers are spread wide.",
      "Both legs reach up toward the sky in a straight line with the pelvis tucked.",
      "The ribcage is lifted.",
      "The gaze is forward."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483084/yoga-api/19_jadqwc.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Strength",
      "Full Body"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness.",
      "Practise only with a qualified instructor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Forearm+Stand+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "yoga-forward-bend-with-shoulder-opener",
    "name": "Forward Bend with Shoulder Opener",
    "sanskritName": "Uttanasana",
    "category": "Yoga",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Practises hamstrings through controlled movement and posture."
    ],
    "instructions": [
      "From a standing position, the body is folded over at the crease of the hip with the spine long.",
      "The neck is relaxed and the crown of the head is towards the earth.",
      "The feet are rooted into the earth.",
      "The toes are actively lifted.",
      "The spine is straight.",
      "The ribcage is lifted.",
      "The chest and the thighs are connected.",
      "The sacrum lifts up toward the sky in dog tilt.",
      "The fingers are interlaced behind the body and the palms are together.",
      "The arms and elbows are straight.",
      "The shoulder blades rotate towards each other as the hands move forward (away from the lower back).",
      "The gaze is down and inward."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483093/yoga-api/38_yb3thk.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Hamstrings"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Forward+Bend+with+Shoulder+Opener+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-handstand",
    "name": "Handstand",
    "sanskritName": "Adho Mukha Vrksasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Practises strength through controlled movement and posture."
    ],
    "instructions": [
      "In this inverted posture the weight of the body is on the hands - shoulder-width apart with fingers forward and parallel to each other (if the shoulders are tight, the index fingers are turned out slightly).",
      "The shoulder blades are firm against the back torso and pulled up toward the tailbone.",
      "The upper arms are rotated outward with the eye of the elbow to the front of the room to keep the shoulder blades broad while the outer arms hug inward in opposing forces for balance and stability.",
      "The palms are spread and the bases of the index fingers are pressed firmly against the earth.",
      "Balance is maintained by keeping the Bandhas engaged while pressing the earth away with straight arms and flexed feet.",
      "The gaze is down and forward."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483085/yoga-api/22_ojzmr8.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Strength",
      "Legs",
      "Balance"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness.",
      "Practise only with a qualified instructor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Handstand+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "yoga-plow",
    "name": "Plow",
    "sanskritName": "Halasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Practises full body through controlled movement and posture."
    ],
    "instructions": [
      "From a supine position, the upper back rests on the earth with the hips and legs revolved back over the torso above and beyond the head towards the earth.",
      "The torso is perpendicular to the earth.",
      "The legs are fully extended with no bend at the knees as the toes reach for the earth.",
      "The hands are either supporting the lower back or extended behind the back on the earth with extended elbows and fingers interlaced (as flexibility allows), opening the shoulders.",
      "The neck is straight.",
      "The chin tucked.",
      "Do not look to the side as this may injure the neck.",
      "The is gaze inward."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483088/yoga-api/27_m4yux9.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Full Body"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness.",
      "Practise only with a qualified instructor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Plow+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "yoga-pyramid",
    "name": "Pyramid",
    "sanskritName": "Parsvottanasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Practises strength through controlled movement and posture."
    ],
    "instructions": [
      "From a standing position with one leg forward and one back lean the torso forward at the crease of the hip joint.",
      "Stop when the torso is parallel to the floor.",
      "Press the fingertips or flat palms to the floor on either side of the front foot, maintaining a straight elongated spine.",
      "If it isn’t possible to touch the floor, or to maintain a straight spine, support the hands on a pair of blocks.",
      "Press the thighs back and lengthen the torso forward, lifting up through the top of the sternum.",
      "Then, as flexibility allows, bring the front torso closer to the top of the thigh without rounding the spine.",
      "Eventually the long front torso will rest down on the thigh.",
      "The gaze is down."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483089/yoga-api/28_uu58tt.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Strength",
      "Hamstrings",
      "Legs"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Pyramid+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-reverse-warrior",
    "name": "Reverse Warrior",
    "sanskritName": "Parsva Virabhadrasana",
    "category": "Yoga",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Practises legs through controlled movement and posture."
    ],
    "instructions": [
      "From warrior II , the lower body stays static while the upper body arches back in a gentle back bend.",
      "The top arm is extended back with the bicep by the ear and the fingers spread wide.",
      "The other arm slides down the back leg resting on the thigh or shin, but not the knee joint.",
      "The gaze is up towards the sky."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483089/yoga-api/29_ww7bot.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Legs"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Reverse+Warrior+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "yoga-splits",
    "name": "Splits",
    "sanskritName": "Hanumanasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Practises flexibility through controlled movement and posture."
    ],
    "instructions": [
      "The hips are parallel and squared to the earth with one leg extended forward.",
      "The opposite leg extended back with the knee and foot squared to the earth.",
      "The inner thighs scissor towards each other.",
      "The hands are by the side body or at the heart center in Anjali Mudra (Salutation Seal) or stretched straight up toward the sky.",
      "The ribcage is lifted.",
      "The heart is open.",
      "The gaze is forward."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483092/yoga-api/36_a2z20a.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Flexibility"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness.",
      "Practise only with a qualified instructor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Splits+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "yoga-crescent-moon",
    "name": "Crescent Moon",
    "sanskritName": "Ashta Chandrasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Practises legs through controlled movement and posture."
    ],
    "instructions": [
      "From mountain pose, on the inhalation bring the hands up and interlace the fingers together.",
      "Exhale, bend to one side, lengthening the opposite of the rib cage and stretch."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483095/yoga-api/39_hqj0sa.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Legs",
      "Balance"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness.",
      "Practise only with a qualified instructor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Crescent+Moon+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "yoga-side-splits",
    "name": "Side Splits",
    "sanskritName": "Upavistha Konasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Practises flexibility through controlled movement and posture."
    ],
    "instructions": [
      "From a wide stance the legs are open and extended sideways to your degree of flexibility.",
      "The outer edges of the feet are rotated and gripping toward the earth.",
      "The weight of the body is supported by the arms.",
      "The palms are rooted into the earth with the fingers pointing towards the body.",
      "There should be no excess weight on the knee or ankle joints as you lower down to your degree of flexibility.",
      "The gaze is down and slightly forward."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483093/yoga-api/40_dkmow6.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Flexibility",
      "Hamstrings",
      "Hips"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness.",
      "Practise only with a qualified instructor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Side+Splits+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "yoga-warrior-three",
    "name": "Warrior Three",
    "sanskritName": "Virabhadrasana Three",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Practises strength through controlled movement and posture."
    ],
    "instructions": [
      "From a standing position, one leg is rooted and perpendicular to the earth while the other leg is raised, extended back and parallel to the earth.",
      "The head of the thighbone of the standing leg presses back towards the heel and is actively rooted into the earth.",
      "The arms and the extended leg lengthen in opposing directions with Bandhas engaged.",
      "The hips are squared and the tailbone presses firmly into the pelvis.",
      "The arms, torso, and extended raised leg should be positioned relatively parallel to the floor.",
      "The gaze is forward or down."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483097/yoga-api/46_lz6v7i.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Strength",
      "Legs",
      "Balance"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness.",
      "Practise only with a qualified instructor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Warrior+Three+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "yoga-wild-thing",
    "name": "Wild Thing",
    "sanskritName": "Camatkarasana",
    "category": "Yoga",
    "difficulty": "Advanced",
    "duration": 3,
    "benefits": [
      "Practises chest through controlled movement and posture."
    ],
    "instructions": [
      "From downward dog pose, elevate one leg toward the sky and stack the corresponding hip over the other hip.",
      "Bring the upper heel as close to the buttocks as possible.",
      "The hips remain stacked; then bring the shoulders forward slowly over the hands.",
      "Replace the corresponding hand to the upraised leg with the other hand and flip yourself over and extend the top hand forward.",
      "The bottom foot is now facing toward the front of the mat and you remain on the ball of the top foot and the corresponding knee is bent.",
      "Continue to lift hips up towards the sky and continue reaching the free hand towards the front of the room and slightly downwards.",
      "Allow the head to curl back."
    ],
    "imageUrl": "https://res.cloudinary.com/dko1be2jy/image/upload/fl_sanitize/v1676483097/yoga-api/48_unoav6.png",
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": null,
    "videoVerified": false,
    "targetAreas": [
      "Chest",
      "Arms"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Move within a comfortable range; stop if you feel pain or dizziness.",
      "Practise only with a qualified instructor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Wild+Thing+Yoga+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "gentle-walking",
    "name": "Gentle Walking",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 15,
    "benefits": [
      "Provides gentle, low-impact movement",
      "Supports general wellbeing",
      "Can feel comfortable during menstruation"
    ],
    "instructions": [
      "Wear comfortable shoes and loose clothing.",
      "Start with a few relaxed steps and stand tall.",
      "Walk at an easy pace where you can chat comfortably.",
      "Let your arms swing naturally.",
      "Finish with a slow minute and a few gentle stretches."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Heart"
    ],
    "equipment": [
      "Comfortable Shoes"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Shorten the walk or slow down on days you feel tired.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "brisk-walking",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Gentle+Walking+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "brisk-walking",
    "name": "Brisk Walking",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 20,
    "benefits": [
      "Builds general fitness",
      "Supports cardiovascular health",
      "Easy to fit into a daily routine"
    ],
    "instructions": [
      "Warm up with 3 minutes of gentle walking.",
      "Increase your pace until you breathe a little faster.",
      "Keep your back tall and shoulders relaxed.",
      "Swing your arms and take slightly longer steps.",
      "Cool down with 3 minutes of slow walking."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Heart"
    ],
    "equipment": [
      "Comfortable Shoes"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Slow down if you cannot speak in short sentences.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "gentle-walking",
    "harderAlternative": "jog-walk-intervals",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Brisk+Walking+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "march-in-place",
    "name": "March in Place",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 8,
    "benefits": [
      "Easy low-impact cardio at home",
      "Warms up the legs",
      "Raises your heart rate gently"
    ],
    "instructions": [
      "Stand tall with your feet hip-width apart.",
      "Lift one knee to a comfortable height.",
      "Lower it and lift the other knee.",
      "Swing your arms naturally.",
      "Continue at a steady pace for the full time."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Heart"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Hold a wall or chair if you feel unsteady.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "step-jacks",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=March+in+Place+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "step-jacks",
    "name": "Step Jacks",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 8,
    "benefits": [
      "Low-impact full-body cardio",
      "Raises your heart rate without jumping",
      "Warms up shoulders and hips"
    ],
    "instructions": [
      "Stand with your feet together.",
      "Step your right foot out to the side while raising your arms.",
      "Bring your foot back and lower your arms.",
      "Repeat with the left foot.",
      "Continue at a steady rhythm for the full time."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Full Body",
      "Heart"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep your movements smooth and controlled.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "march-in-place",
    "harderAlternative": "jumping-jacks",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Step+Jacks+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "jumping-jacks",
    "name": "Jumping Jacks",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Raises your heart rate quickly",
      "Works the whole body",
      "Good warm-up exercise"
    ],
    "instructions": [
      "Stand tall with your feet together and arms down.",
      "Jump your feet apart while raising your arms overhead.",
      "Land softly on the balls of your feet.",
      "Jump back to the start position.",
      "Repeat for 30 seconds, rest, and do 3 rounds."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Full Body",
      "Heart"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Choose Step Jacks if jumping feels uncomfortable.",
      "Land softly to protect your knees.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "step-jacks",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Jumping+Jacks+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "jog-walk-intervals",
    "name": "Jog-Walk Intervals",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 20,
    "benefits": [
      "Builds running fitness gradually",
      "Mixes recovery with effort",
      "Supports cardiovascular fitness"
    ],
    "instructions": [
      "Warm up with 3 minutes of brisk walking.",
      "Jog gently for 1 minute.",
      "Walk for 2 minutes to recover.",
      "Repeat the cycle 4 to 5 times.",
      "Cool down with 3 minutes of easy walking."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Heart"
    ],
    "equipment": [
      "Running Shoes"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Increase jogging time gradually over weeks.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "brisk-walking",
    "harderAlternative": "jogging",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Jog-Walk+Intervals+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "jogging",
    "name": "Jogging",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 20,
    "benefits": [
      "Builds endurance",
      "Supports cardiovascular fitness",
      "Can be done outdoors almost anywhere"
    ],
    "instructions": [
      "Warm up with 5 minutes of brisk walking.",
      "Start jogging at a pace where you can still talk.",
      "Land softly with relaxed shoulders.",
      "Maintain your pace for the planned time.",
      "Walk for 5 minutes to cool down and stretch."
    ],
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/running.mp4",
    "videoTitle": "Running demonstration",
    "targetAreas": [
      "Legs",
      "Heart"
    ],
    "equipment": [
      "Running Shoes"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Wear supportive shoes and avoid very hard surfaces.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "jog-walk-intervals",
    "harderAlternative": "interval-running",
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/running.jpg",
    "videoType": "mp4",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "interval-running",
    "name": "Interval Running",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Advanced",
    "duration": 25,
    "benefits": [
      "Improves speed and stamina",
      "Builds fitness variety",
      "Efficient for experienced runners"
    ],
    "instructions": [
      "Warm up with 8 minutes of easy jogging.",
      "Run at a hard but controlled pace for 1 minute.",
      "Jog or walk for 90 seconds to recover.",
      "Repeat for 5 to 6 rounds.",
      "Cool down with 5 minutes of walking."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Heart"
    ],
    "equipment": [
      "Running Shoes"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Only after you jog comfortably; build up slowly.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "jogging",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Interval+Running+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "low-impact-dance-cardio",
    "name": "Low-Impact Dance Cardio",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 15,
    "benefits": [
      "Makes cardio enjoyable",
      "Improves coordination",
      "Raises your mood with music"
    ],
    "instructions": [
      "Choose a favourite upbeat playlist.",
      "March in place for a minute to warm up.",
      "Step side to side with arm movements.",
      "Add easy turns and hip sways, keeping your feet low.",
      "Continue to the music, then slow down for the final minute."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Full Body",
      "Heart"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep moves small and avoid jumping.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "dance-workout",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Low-Impact+Dance+Cardio+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "dance-workout",
    "name": "Dance Workout",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 20,
    "benefits": [
      "Raises your heart rate with enjoyable movement",
      "Improves rhythm and coordination",
      "Works the whole body"
    ],
    "instructions": [
      "Warm up with 3 minutes of easy dance steps.",
      "Pick an energetic track and add bigger arm movements.",
      "Include squats, side steps and light jumps.",
      "Keep dancing to the beat at a pace that feels energising.",
      "Cool down with slow steps and stretches."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Full Body",
      "Heart"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Clear space to avoid tripping.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "low-impact-dance-cardio",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Dance+Workout+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "easy-cycling",
    "name": "Easy Cycling",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 20,
    "benefits": [
      "Low-impact cardio",
      "Strengthens the legs",
      "Gentle on the joints"
    ],
    "instructions": [
      "Adjust the saddle so your knee is slightly bent at the bottom of the pedal stroke.",
      "Start pedalling slowly.",
      "Keep an easy, steady pace.",
      "Relax your shoulders and grip lightly.",
      "Slow down for the last 3 minutes."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Heart"
    ],
    "equipment": [
      "Bicycle or Stationary Bike"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Wear a helmet if cycling outdoors.",
      "Choose quiet, safe routes.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "steady-cycling",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Easy+Cycling+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "steady-cycling",
    "name": "Steady Cycling",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 30,
    "benefits": [
      "Builds leg strength and endurance",
      "Supports heart fitness",
      "Can be varied with terrain"
    ],
    "instructions": [
      "Warm up with 5 minutes of easy pedalling.",
      "Increase the pace until your breathing is faster but controlled.",
      "Maintain a steady cadence.",
      "Stay hydrated.",
      "Cool down with 5 minutes of slow pedalling."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Heart"
    ],
    "equipment": [
      "Bicycle or Stationary Bike"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Wear a helmet if cycling outdoors.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "easy-cycling",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Steady+Cycling+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "step-ups",
    "name": "Step-Ups",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 8,
    "benefits": [
      "Strengthens the legs and glutes",
      "Improves lower-body control",
      "Provides low-impact cardio"
    ],
    "instructions": [
      "Stand facing a sturdy step.",
      "Step up with your right foot.",
      "Bring your left foot up to meet it.",
      "Step down with your right, then your left.",
      "Alternate the leading leg every minute."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Glutes"
    ],
    "equipment": [
      "Sturdy Step or Bottom Stair"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Hold a handrail for balance.",
      "Use a low step at first.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Step-Ups+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "supported-squat",
    "name": "Supported Squat",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Builds basic squat strength with support",
      "Teaches good squat form",
      "Safe for beginners"
    ],
    "instructions": [
      "Stand with your hands on a counter or chair back.",
      "Place your feet shoulder-width apart.",
      "Push your hips back and bend your knees.",
      "Lower only as far as comfortable.",
      "Press through your heels to stand and repeat 8 to 10 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Thighs",
      "Glutes"
    ],
    "equipment": [
      "Sturdy Chair or Counter"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep your knees in line with your toes.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "bodyweight-squat",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Supported+Squat+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "bodyweight-squat",
    "name": "Bodyweight Squat",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Strengthens the legs and glutes",
      "Supports everyday movements like standing up",
      "Builds core stability"
    ],
    "instructions": [
      "Stand with your feet shoulder-width apart.",
      "Extend your arms in front for balance.",
      "Push your hips back and bend your knees.",
      "Lower until your thighs are close to parallel.",
      "Press through your heels to stand and repeat 10 to 12 times."
    ],
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/squat.mp4",
    "videoTitle": "Squat demonstration",
    "targetAreas": [
      "Thighs",
      "Glutes",
      "Core"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Keep your chest lifted and knees tracking over your toes.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "supported-squat",
    "harderAlternative": "sumo-squat",
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/squat.jpg",
    "videoType": "mp4",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "sumo-squat",
    "name": "Sumo Squat",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 6,
    "benefits": [
      "Targets the inner thighs and glutes",
      "Builds leg strength",
      "Improves hip mobility"
    ],
    "instructions": [
      "Stand with your feet wider than your shoulders and toes turned out.",
      "Keep your chest tall and hands together at your chest.",
      "Bend your knees and lower your hips.",
      "Keep your knees in line with your toes.",
      "Press through your heels to stand and repeat 10 to 12 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Inner Thighs",
      "Glutes",
      "Thighs"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Reduce the depth if your hips or knees feel strained.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "bodyweight-squat",
    "harderAlternative": "jump-squat",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Sumo+Squat+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "jump-squat",
    "name": "Jump Squat",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Advanced",
    "duration": 5,
    "benefits": [
      "Builds explosive leg power",
      "Raises your heart rate quickly",
      "Challenges coordination"
    ],
    "instructions": [
      "Stand with your feet shoulder-width apart.",
      "Lower into a squat.",
      "Explode upwards, jumping lightly off the floor.",
      "Land softly with bent knees.",
      "Go straight into the next squat; do 8 to 10 reps."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Thighs",
      "Glutes",
      "Calves"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Only after you are confident with squats.",
      "Land softly to protect your knees and ankles.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "sumo-squat",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Jump+Squat+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "glute-bridge",
    "name": "Glute Bridge",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Strengthens the glutes",
      "Supports the lower back",
      "Easy to do at home"
    ],
    "instructions": [
      "Lie on your back with your knees bent and feet flat.",
      "Rest your arms by your sides.",
      "Press through your heels and lift your hips.",
      "Squeeze your glutes at the top.",
      "Lower slowly and repeat 10 to 12 times."
    ],
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/hip-raise-bridge.mp4",
    "videoTitle": "Glute Bridge demonstration",
    "targetAreas": [
      "Glutes",
      "Hamstrings",
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep your lower back relaxed, not arched.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "single-leg-glute-bridge",
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/hip-raise-bridge.jpg",
    "videoType": "mp4",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "single-leg-glute-bridge",
    "name": "Single-Leg Glute Bridge",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 6,
    "benefits": [
      "Challenges glute strength",
      "Improves balance and hip stability",
      "Builds control"
    ],
    "instructions": [
      "Lie on your back with your knees bent.",
      "Extend one leg straight, in line with your thigh.",
      "Press through the other heel and lift your hips.",
      "Keep your hips level.",
      "Lower slowly, do 6 to 8 reps, then switch."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Glutes",
      "Hamstrings",
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Return to the two-leg version if your hips drop.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "glute-bridge",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Single-Leg+Glute+Bridge+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "supported-reverse-lunge",
    "name": "Supported Reverse Lunge",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Builds single-leg strength safely",
      "Improves balance",
      "Strengthens the glutes"
    ],
    "instructions": [
      "Stand holding a counter or chair for support.",
      "Step one foot back.",
      "Bend both knees and lower slightly.",
      "Keep your front knee over your ankle.",
      "Press through the front foot to return and repeat 6 to 8 times on each leg."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Thighs",
      "Glutes"
    ],
    "equipment": [
      "Sturdy Chair or Counter"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a small step and a shallow bend.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "reverse-lunge",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Supported+Reverse+Lunge+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "reverse-lunge",
    "name": "Reverse Lunge",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 6,
    "benefits": [
      "Strengthens the legs and glutes",
      "Improves balance",
      "Builds lower-body control"
    ],
    "instructions": [
      "Stand tall with your hands on your hips.",
      "Step one foot back.",
      "Lower your back knee towards the floor.",
      "Keep your front knee above your ankle.",
      "Press through your front foot to return and do 8 to 10 reps on each leg."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Thighs",
      "Glutes",
      "Core"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Hold a wall for support if needed.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "supported-reverse-lunge",
    "harderAlternative": "walking-lunge",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Reverse+Lunge+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "walking-lunge",
    "name": "Walking Lunge",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 8,
    "benefits": [
      "Builds leg strength",
      "Improves balance and coordination",
      "Works the glutes"
    ],
    "instructions": [
      "Stand tall with your hands on your hips.",
      "Step forward and lower into a lunge.",
      "Keep your torso upright.",
      "Press through your front foot and step forward with the back leg.",
      "Continue for 10 to 12 steps in total."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Thighs",
      "Glutes",
      "Core"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Take shorter steps if your knees feel strained.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "reverse-lunge",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Walking+Lunge+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "calf-raises",
    "name": "Calf Raises",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Strengthens the calves",
      "Supports ankle stability",
      "Helps with balance"
    ],
    "instructions": [
      "Stand with your feet hip-width apart, holding a wall.",
      "Press into the balls of your feet.",
      "Lift your heels as high as comfortable.",
      "Pause briefly at the top.",
      "Lower slowly and repeat 12 to 15 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Calves",
      "Ankles"
    ],
    "equipment": [
      "Wall or Chair for Support"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Move slowly and keep your ankles straight.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Calf+Raises+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "wall-sit",
    "name": "Wall Sit",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Builds leg endurance",
      "Strengthens the thighs and glutes",
      "Requires no equipment"
    ],
    "instructions": [
      "Stand with your back against a wall.",
      "Walk your feet forward and slide your back down.",
      "Aim for your knees to bend at about 90 degrees.",
      "Keep your back flat against the wall.",
      "Hold for 20 to 30 seconds, rest, and repeat 3 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Thighs",
      "Glutes"
    ],
    "equipment": [
      "Wall"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Reduce the knee bend if you feel knee strain.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "supported-squat",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Wall+Sit+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "clamshells",
    "name": "Clamshells",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Strengthens the outer hips",
      "Supports hip stability",
      "Gentle and low-impact"
    ],
    "instructions": [
      "Lie on your side with your knees bent and feet together.",
      "Rest your head on your arm.",
      "Keep your feet together and lift your top knee.",
      "Avoid rolling your hips backward.",
      "Lower slowly and repeat 10 to 12 times on each side."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Hips",
      "Glutes"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep the movement small and controlled.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Clamshells+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "wall-push-up",
    "name": "Wall Push-Up",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Builds upper-body strength gently",
      "Teaches push-up form",
      "Safe starting point"
    ],
    "instructions": [
      "Stand an arm's length from a wall.",
      "Place your hands on the wall at shoulder height.",
      "Bend your elbows and lean towards the wall.",
      "Keep your body in a straight line.",
      "Push back to start and repeat 10 to 12 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Chest",
      "Arms",
      "Shoulders"
    ],
    "equipment": [
      "Wall"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep your elbows at about 45 degrees from your body.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "knee-push-up",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Wall+Push-Up+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "knee-push-up",
    "name": "Knee Push-Up",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Builds upper-body strength",
      "Prepares you for standard push-ups",
      "Engages the core"
    ],
    "instructions": [
      "Start on hands and knees with your hands under your shoulders.",
      "Walk your knees back slightly.",
      "Lower your chest towards the floor with a straight line from knees to head.",
      "Keep your elbows at about 45 degrees.",
      "Press back up and repeat 6 to 8 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Chest",
      "Arms",
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Return to wall push-ups if your wrists or shoulders feel strained.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "wall-push-up",
    "harderAlternative": "standard-push-up",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Knee+Push-Up+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "standard-push-up",
    "name": "Standard Push-Up",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Builds strength in the chest, arms and core",
      "Works many muscles at once",
      "Needs no equipment"
    ],
    "instructions": [
      "Start in a high plank with your hands under your shoulders.",
      "Keep your body in one straight line.",
      "Lower your chest towards the floor.",
      "Keep your elbows at about 45 degrees.",
      "Press back up and repeat 5 to 10 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Chest",
      "Arms",
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Switch to knee push-ups if your form slips.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "knee-push-up",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Standard+Push-Up+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "chair-tricep-dip",
    "name": "Chair Tricep Dip",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Strengthens the back of the arms",
      "Builds shoulder stability",
      "Easy to set up at home"
    ],
    "instructions": [
      "Sit on the edge of a sturdy chair with your hands next to your hips.",
      "Slide your hips off the chair.",
      "Keep your feet flat and knees bent.",
      "Lower by bending your elbows to about 90 degrees.",
      "Press back up and repeat 8 to 10 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Triceps",
      "Shoulders"
    ],
    "equipment": [
      "Sturdy Chair"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Make sure the chair will not slip; keep your shoulders away from your ears.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "wall-push-up",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Chair+Tricep+Dip+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "band-row",
    "name": "Resistance Band Row",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 6,
    "benefits": [
      "Strengthens the upper back",
      "Supports posture",
      "Gentle on the joints"
    ],
    "instructions": [
      "Sit with your legs extended and loop a band around your feet.",
      "Hold the ends with your arms straight.",
      "Sit tall with your chest lifted.",
      "Pull your elbows back and squeeze your shoulder blades.",
      "Return slowly and repeat 10 to 12 times."
    ],
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-straight-back-seated-row.mp4",
    "videoTitle": "Band Straight-Back Seated Row demonstration",
    "targetAreas": [
      "Upper Back",
      "Biceps"
    ],
    "equipment": [
      "Resistance Band"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Choose a light band and keep your shoulders relaxed.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-straight-back-seated-row.jpg",
    "videoType": "mp4",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "shoulder-press",
    "name": "Shoulder Press",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 6,
    "benefits": [
      "Strengthens the shoulders and arms",
      "Supports upper-body strength",
      "Helps with overhead tasks"
    ],
    "instructions": [
      "Stand or sit tall with a weight in each hand at shoulder height.",
      "Keep your core lightly engaged.",
      "Press the weights overhead.",
      "Avoid arching your back.",
      "Lower with control and repeat 8 to 10 times."
    ],
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/military-press.mp4",
    "videoTitle": "Military Press demonstration",
    "targetAreas": [
      "Shoulders",
      "Triceps"
    ],
    "equipment": [
      "Light Dumbbells or Water Bottles"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Start with light weights and keep your ribs down.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/military-press.jpg",
    "videoType": "mp4",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "bicep-curl",
    "name": "Bicep Curl",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Strengthens the front of the arms",
      "Supports carrying and lifting",
      "Easy to learn"
    ],
    "instructions": [
      "Stand with your feet hip-width apart, a weight in each hand.",
      "Keep your elbows close to your body.",
      "Curl the weights towards your shoulders.",
      "Pause briefly at the top.",
      "Lower slowly and repeat 10 to 12 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Biceps"
    ],
    "equipment": [
      "Light Dumbbells or Water Bottles"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Avoid swinging your body.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Bicep+Curl+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "pelvic-tilt",
    "name": "Pelvic Tilt",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Gently mobilises the lower back",
      "Teaches core engagement",
      "Can ease stiffness"
    ],
    "instructions": [
      "Lie on your back with your knees bent and feet flat.",
      "Rest your arms by your sides.",
      "Exhale and gently flatten your lower back to the mat.",
      "Hold for 3 seconds.",
      "Release and repeat 10 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Lower Back",
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Keep the movement small and gentle.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Pelvic+Tilt+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "dead-bug",
    "name": "Dead Bug",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Builds deep core control",
      "Protects the lower back",
      "Easy to scale"
    ],
    "instructions": [
      "Lie on your back with your arms up and knees bent over your hips.",
      "Press your lower back lightly into the mat.",
      "Slowly lower your right arm and left leg.",
      "Return to the start.",
      "Switch sides and repeat 8 to 10 times on each side."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Core"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep your back from arching; make the range smaller if needed.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "bicycle-crunch",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Dead+Bug+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "bird-dog",
    "name": "Bird Dog",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Builds core and back stability",
      "Improves balance",
      "Gentle on the spine"
    ],
    "instructions": [
      "Start on hands and knees.",
      "Keep your spine neutral.",
      "Extend your right arm and left leg.",
      "Hold for 2 seconds.",
      "Return and switch sides, repeating 8 times each side."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Core",
      "Back",
      "Glutes"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Pad your knees and move slowly.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Bird+Dog+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "knee-plank",
    "name": "Knee Plank",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Builds core and shoulder strength",
      "Prepares you for a full plank",
      "Easier on the lower back"
    ],
    "instructions": [
      "Start on hands and knees.",
      "Walk your knees back so your body forms a line from knees to head.",
      "Engage your core lightly.",
      "Keep your shoulders over your wrists.",
      "Hold for 15 to 20 seconds, rest and repeat 3 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Core",
      "Shoulders"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Pad your knees.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "forearm-plank",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Knee+Plank+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "forearm-plank",
    "name": "Forearm Plank",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 3,
    "benefits": [
      "Builds core strength",
      "Strengthens the shoulders",
      "Improves posture"
    ],
    "instructions": [
      "Place your forearms on the mat with elbows under shoulders.",
      "Step your feet back into a straight line.",
      "Draw your belly in gently.",
      "Keep your hips level.",
      "Hold for 20 to 30 seconds, rest and repeat 3 times."
    ],
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/front-plank-female.mp4",
    "videoTitle": "Front Plank demonstration",
    "targetAreas": [
      "Core",
      "Shoulders"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Drop to your knees if your back sags.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "knee-plank",
    "harderAlternative": null,
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/front-plank-female.jpg",
    "videoType": "mp4",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "bicycle-crunch",
    "name": "Bicycle Crunch",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Strengthens the abs and obliques",
      "Builds coordination",
      "Needs no equipment"
    ],
    "instructions": [
      "Lie on your back with your hands lightly behind your head.",
      "Lift your shoulders slightly off the mat.",
      "Bring your right elbow towards your left knee.",
      "Switch sides in a pedalling motion.",
      "Continue for 10 to 12 reps per side."
    ],
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/45-degree-bycicle-twisting-crunch.mp4",
    "videoTitle": "45-Degree Bicycle Twisting Crunch demonstration",
    "targetAreas": [
      "Abs",
      "Obliques"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Avoid pulling on your neck; try Dead Bug if your back feels strained.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "dead-bug",
    "harderAlternative": null,
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/45-degree-bycicle-twisting-crunch.jpg",
    "videoType": "mp4",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "neck-rolls",
    "name": "Neck Rolls",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Releases neck tension",
      "Helps after long periods at a desk",
      "Gentle mobility"
    ],
    "instructions": [
      "Sit or stand tall with relaxed shoulders.",
      "Lower your chin towards your chest.",
      "Slowly roll your right ear towards your right shoulder.",
      "Roll back to centre and over to the left.",
      "Repeat slowly 5 times each way."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Neck",
      "Upper Back"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Avoid rolling your head backwards if you feel dizzy.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Neck+Rolls+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "shoulder-rolls",
    "name": "Shoulder Rolls",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Releases shoulder tension",
      "Improves shoulder mobility",
      "Helps reduce stiffness from sitting"
    ],
    "instructions": [
      "Stand or sit tall with your arms relaxed.",
      "Lift your shoulders towards your ears.",
      "Roll them back and down in a large circle.",
      "Do 8 rolls backwards.",
      "Do 8 rolls forwards."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Shoulders",
      "Upper Back"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Move slowly and keep your neck relaxed.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Shoulder+Rolls+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "hamstring-stretch",
    "name": "Seated Hamstring Stretch",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Stretches the back of the legs",
      "Helps flexibility",
      "Gentle and easy"
    ],
    "instructions": [
      "Sit near the edge of a chair.",
      "Extend your right leg with the heel on the floor.",
      "Keep your back straight.",
      "Hinge forward until you feel a mild stretch.",
      "Hold for 20 to 30 seconds and switch legs."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Hamstrings",
      "Lower Back"
    ],
    "equipment": [
      "Exercise Mat or Chair"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Stretch only to mild tension, not pain.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Seated+Hamstring+Stretch+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "standing-quad-stretch",
    "name": "Standing Quad Stretch",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Stretches the front of the thighs",
      "Eases tightness after walking or cycling",
      "Improves flexibility"
    ],
    "instructions": [
      "Stand tall with one hand on a wall.",
      "Bend your right knee and hold your ankle.",
      "Keep your knees close together.",
      "Gently press your hips forward.",
      "Hold for 20 to 30 seconds and switch legs."
    ],
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-quadriceps-stretch.mp4",
    "videoTitle": "Standing Quadriceps Stretch demonstration",
    "targetAreas": [
      "Thighs",
      "Hip Flexors"
    ],
    "equipment": [
      "Wall for Support"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Hold a strap or towel around your ankle if you cannot reach it.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-quadriceps-stretch.jpg",
    "videoType": "mp4",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "hip-flexor-stretch",
    "name": "Kneeling Hip Flexor Stretch",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Stretches the front of the hips",
      "Helps offset long periods of sitting",
      "Improves hip flexibility"
    ],
    "instructions": [
      "Kneel on a cushion with your right foot forward.",
      "Keep your torso upright.",
      "Gently press your hips forward.",
      "Tuck your tailbone slightly.",
      "Hold for 20 to 30 seconds and switch sides."
    ],
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-crossover-kneeling-hip-flexor-stretch.mp4",
    "videoTitle": "Crossover Kneeling Hip Flexor Stretch demonstration",
    "targetAreas": [
      "Hip Flexors",
      "Thighs"
    ],
    "equipment": [
      "Yoga Mat",
      "Cushion"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Cushion your knee and avoid arching your lower back.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-crossover-kneeling-hip-flexor-stretch.jpg",
    "videoType": "mp4",
    "videoVerified": false,
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "doorway-chest-stretch",
    "name": "Doorway Chest Stretch",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Opens the chest",
      "Helps counter rounded posture",
      "Easy to do anywhere"
    ],
    "instructions": [
      "Stand in a doorway.",
      "Place your forearms on the frame, elbows at shoulder height.",
      "Step one foot through.",
      "Gently lean forward until you feel a mild stretch.",
      "Hold for 20 to 30 seconds and repeat 3 times."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Chest",
      "Shoulders"
    ],
    "equipment": [
      "Doorway"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Keep the stretch gentle and avoid pain in the front of the shoulder.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Doorway+Chest+Stretch+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "open-book-rotation",
    "name": "Open Book Rotation",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 4,
    "benefits": [
      "Improves upper-back mobility",
      "Opens the chest",
      "Gentle and relaxing"
    ],
    "instructions": [
      "Lie on your side with your knees bent and arms in front.",
      "Keep your knees together.",
      "Lift your top arm and open it across to the other side.",
      "Follow your hand with your eyes.",
      "Return and repeat 8 times, then switch sides."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Spine",
      "Chest",
      "Shoulders"
    ],
    "equipment": [
      "Yoga Mat"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Move within a comfortable range.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Open+Book+Rotation+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "hip-circles",
    "name": "Standing Hip Circles",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Improves hip mobility",
      "Warms up the lower body",
      "Releases stiffness"
    ],
    "instructions": [
      "Stand with your feet hip-width apart and hands on your hips.",
      "Slightly bend your knees.",
      "Draw slow circles with your hips.",
      "Do 8 circles in one direction.",
      "Switch direction and repeat."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Hips",
      "Lower Back"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": true,
    "precautions": [
      "Hold a wall if you feel unsteady.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Standing+Hip+Circles+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "single-leg-balance",
    "name": "Single-Leg Balance",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Improves balance",
      "Strengthens the ankle and leg muscles",
      "Supports stability in daily life"
    ],
    "instructions": [
      "Stand next to a wall or chair.",
      "Shift your weight to your right foot.",
      "Lift your left foot slightly off the floor.",
      "Hold for 10 to 20 seconds.",
      "Lower and switch legs."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Ankles",
      "Legs",
      "Core"
    ],
    "equipment": [
      "Wall or Chair for Support"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep a hand on support until steady.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": "single-leg-reach",
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Single-Leg+Balance+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "single-leg-reach",
    "name": "Single-Leg Reach",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 4,
    "benefits": [
      "Challenges balance and control",
      "Strengthens the standing leg",
      "Engages the core"
    ],
    "instructions": [
      "Stand on your right foot with a soft knee.",
      "Hinge slightly at the hips.",
      "Reach your left hand towards a marker ahead.",
      "Return upright without touching the floor with your left foot.",
      "Do 6 to 8 reps, then switch."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Core",
      "Balance"
    ],
    "equipment": [
      "Cone or Cushion (optional)"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Practise near a wall for support.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": "single-leg-balance",
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Single-Leg+Reach+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "low-impact-home-circuit",
    "name": "Low-Impact Home Circuit",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 20,
    "benefits": [
      "Combines strength and cardio",
      "Needs no equipment",
      "Easy to adapt to your fitness level"
    ],
    "instructions": [
      "Warm up with 3 minutes of marching in place.",
      "Do 40 seconds of squats, then rest 20 seconds.",
      "Do 40 seconds each of knee push-ups, glute bridges and step jacks.",
      "Rest 1 minute and repeat the circuit twice.",
      "Cool down with gentle stretches."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Full Body"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Swap any move for an easier option when needed.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Low-Impact+Home+Circuit+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "heel-to-toe-walk",
    "name": "Heel-to-Toe Walk",
    "sanskritName": null,
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 3,
    "benefits": [
      "Improves balance",
      "Builds coordination",
      "Strengthens small stabilising muscles"
    ],
    "instructions": [
      "Stand near a wall for support.",
      "Place your right heel directly in front of your left toes.",
      "Step the left heel in front of the right toes.",
      "Walk in a straight line for 10 steps.",
      "Turn and repeat."
    ],
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "targetAreas": [
      "Legs",
      "Ankles",
      "Balance"
    ],
    "equipment": [
      "Wall or Hallway"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Keep a hand near a wall.",
      "Stop and rest if you feel pain, dizziness or unusual discomfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "imageUrl": null,
    "videoType": null,
    "videoVerified": false,
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Heel-to-Toe+Walk+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0489",
    "name": "45 Degree Hyperextension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains erector spinae through controlled movement."
    ],
    "instructions": [
      "Position yourself on the 45-degree hyperextension bench with ankles secured.",
      "Cross arms over chest or place hands behind head.",
      "Lower your upper body forward at the hips.",
      "Stop when your upper body is just below parallel to the floor.",
      "Lift your torso back up in line with your legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/45-degree-hyperextension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/45-degree-hyperextension.mp4",
    "videoTitle": "45 Degree Hyperextension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "erector spinae",
      "glutes",
      "hamstrings",
      "lower back"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the back.",
      "Avoid overextending at the top.",
      "Avoid using momentum."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back straight",
      "Hinge from hips",
      "Engage glutes",
      "Avoid hyperextending spine"
    ],
    "breathing": "Exhale as you rise, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-stretching-all-fours-squad-stretch",
    "name": "All Fours Groin Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains adductors through controlled movement."
    ],
    "instructions": [
      "Start on hands and knees (quadruped position).",
      "Slide knees apart, keeping shins and feet in line with knees.",
      "Lower hips toward the floor, maintaining a flat back.",
      "Move hips back gently until you feel a stretch in the groin.",
      "Hold the position and breathe deeply."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-all-fours-squad-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-all-fours-squad-stretch.mp4",
    "videoTitle": "All Fours Groin Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "adductors",
      "gluteus maximus",
      "hamstrings"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching lower back.",
      "Avoid letting feet come together.",
      "Avoid overstretching past comfort."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep spine neutral",
      "Move slowly",
      "Avoid bouncing",
      "Relax into stretch"
    ],
    "breathing": "Breathe slowly and deeply throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0970",
    "name": "Band Assisted Pull-up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Loop the band securely over a pull-up bar and place one foot or knee into the bottom of the band.",
      "Grip the bar slightly wider than shoulder width with your palms facing away from you.",
      "Hang with straight arms, tighten your midsection, and pull your shoulders down away from your ears.",
      "Pull yourself up by driving your elbows down and back until your chin clears the bar.",
      "Lower yourself with control until your arms are straight again, keeping tension through your torso."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-assisted-pull-up.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-assisted-pull-up.mp4",
    "videoTitle": "Band Assisted Pull-up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid kicking or swinging to get up.",
      "Avoid shrugging shoulders up toward the ears.",
      "Avoid stopping short with the chin below the bar.",
      "Avoid dropping quickly to the bottom without control."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive elbows to hips",
      "Keep ribs down",
      "Shoulders away from ears",
      "Control the descent"
    ],
    "breathing": "Inhale at the bottom before you pull, exhale as you pull up, and inhale again as you lower under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-band-bent-over-rear-lateral-raise",
    "name": "Band Bent-Over Rear Lateral Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains rear deltoids through controlled movement."
    ],
    "instructions": [
      "Stand on a resistance band, feet shoulder-width apart.",
      "Hinge forward at hips, keeping back flat.",
      "Hold band with both hands, arms hanging down.",
      "Raise arms out to sides until parallel with shoulders.",
      "Lower arms back down with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-bent-over-rear-lateral-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-bent-over-rear-lateral-raise.mp4",
    "videoTitle": "Band Bent-Over Rear Lateral Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rear deltoids",
      "rhoboids",
      "trapezius",
      "infraspinatus"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding back.",
      "Avoid shrugging shoulders.",
      "Avoid using momentum."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Flat back",
      "Slight elbow bend",
      "Squeeze shoulders",
      "Slow control"
    ],
    "breathing": "Exhale during the raise, inhale during the lowering.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-3006",
    "name": "Band Hip Abduction",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains gluteus medius through controlled movement."
    ],
    "instructions": [
      "Place a resistance band around your thighs or ankles.",
      "Stand tall with feet hip-width apart.",
      "Shift weight to one leg.",
      "Lift the other leg laterally against band resistance.",
      "Return leg to start; repeat on both sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-hip-abduction.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-hip-abduction.mp4",
    "videoTitle": "Band Hip Abduction demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "gluteus medius",
      "gluteus minimus",
      "tensor fasciae latae"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning torso.",
      "Avoid poor balance.",
      "Avoid letting band snap back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep chest up",
      "Stable standing leg",
      "Move slowly",
      "Feel glute engagement"
    ],
    "breathing": "Exhale as you lift leg, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-band-hip-adduction",
    "name": "Band Hip Adduction",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains adductors through controlled movement."
    ],
    "instructions": [
      "Secure a resistance band to a sturdy anchor at ankle height.",
      "Loop the other end around your working ankle.",
      "Stand tall and hold onto a support if needed.",
      "Bring your working leg across your body, adducting at the hip.",
      "Slowly return to the starting position and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-hip-adduction.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-hip-adduction.mp4",
    "videoTitle": "Band Hip Adduction demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "adductors",
      "gluteus medius",
      "quadriceps"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid rotating hips outward.",
      "Avoid bending the standing leg excessively."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep core tight",
      "Move with control",
      "Avoid swinging",
      "Maintain upright posture"
    ],
    "breathing": "Exhale as you pull leg inward, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0983",
    "name": "Band Kneeling One Arm Pulldown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Anchor the band overhead and kneel facing the anchor point.",
      "Grab the band with one hand and extend that arm up and slightly forward.",
      "Brace your torso and keep your chest tall without leaning back.",
      "Pull your elbow down toward your side until your hand reaches about shoulder or rib level.",
      "Squeeze your lat at the bottom while keeping your shoulder down.",
      "Slowly straighten your arm back overhead under control.",
      "Complete all reps on one side, then switch arms."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-kneeling-one-arm-pulldown.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-kneeling-one-arm-pulldown.mp4",
    "videoTitle": "Band Kneeling One Arm Pulldown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps",
      "rhomboids"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning the torso back to finish the pull.",
      "Avoid shrugging the shoulder up toward the ear.",
      "Avoid bending and straightening the wrist during the pull.",
      "Avoid letting the band snap the arm back overhead."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive elbow to your side",
      "Keep ribs down",
      "Shoulder away from your ear",
      "Move slowly on the return"
    ],
    "breathing": "Inhale as your arm returns overhead, and exhale as you pull the band down to your side.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1017",
    "name": "Band One Arm Front Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains anterior deltoid through controlled movement."
    ],
    "instructions": [
      "Stand with one foot on the band for resistance.",
      "Hold handle in one hand at thigh level, palm facing down.",
      "Keep arm straight, raise it forward to shoulder height.",
      "Pause briefly at the top.",
      "Lower arm back down slowly and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-one-arm-forward-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-one-arm-forward-raise.mp4",
    "videoTitle": "Band One Arm Front Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "anterior deltoid",
      "upper pectorals",
      "serratus anterior"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the arm.",
      "Avoid bending at the elbow.",
      "Avoid raising above shoulder."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Raise to shoulder height",
      "Keep elbow soft",
      "Don't swing",
      "Control the descent"
    ],
    "breathing": "Exhale as you lift, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-band-one-leg-kickback-bent-position",
    "name": "Band One-Leg Kickback (Bent Position)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Anchor the band and loop it around your working ankle.",
      "Start on all fours with hands under shoulders and knees bent.",
      "Engage your core and extend one leg backward against band resistance.",
      "Pause and squeeze the glute at the top.",
      "Return to starting position and repeat for desired reps, then switch legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-one-leg-kickback-bent-position.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-one-leg-kickback-bent-position.mp4",
    "videoTitle": "Band One-Leg Kickback (Bent Position) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "lower back"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid sagging the lower back.",
      "Avoid rotating the hips.",
      "Avoid using momentum."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back flat",
      "Drive heel upward",
      "Squeeze glutes",
      "Avoid arching lower back"
    ],
    "breathing": "Exhale as you kick back, inhale as you bring the knee in.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-new-band-overhead-triceps-extension",
    "name": "Band Overhead Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Stand on the middle of the band with feet hip-width apart and hold one end in each hand.",
      "Raise your hands overhead and bend your elbows so your hands move behind your head.",
      "Keep your upper arms close to your ears and brace your midsection.",
      "Straighten your elbows to press the band overhead until your arms are fully extended.",
      "Pause briefly at the top, then bend your elbows slowly to return behind your head.",
      "Repeat without letting your elbows flare wide."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-overhead-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-overhead-triceps-extension.mp4",
    "videoTitle": "Band Overhead Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "shoulders",
      "core"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbows flare out to the sides.",
      "Avoid lower back arches as the band goes overhead.",
      "Avoid upper arms drift forward and backward.",
      "Avoid only moving partway instead of fully extending."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows point forward",
      "Upper arms stay still",
      "Brace your ribs down",
      "Fully straighten the elbows"
    ],
    "breathing": "Inhale as you lower your hands behind your head, and exhale as you straighten your elbows overhead.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0976",
    "name": "Band Prone Leg Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Anchor the band securely at ground level.",
      "Lie face down with legs extended.",
      "Loop the band around your ankle.",
      "Flex your knee, bringing your heel toward your glutes.",
      "Slowly return to the start; repeat and switch legs if desired."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-leg-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-leg-curl.mp4",
    "videoTitle": "Band Prone Leg Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "gastrocnemius",
      "gluteus maximus"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting hips off ground.",
      "Avoid using momentum.",
      "Avoid letting band snap back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips down",
      "Point toes away",
      "Squeeze hamstrings at top",
      "Control lowering phase"
    ],
    "breathing": "Exhale as you curl, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0991",
    "name": "Band Pull Through",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Anchor the band at floor level and loop it between your legs.",
      "Face away from the anchor and walk forward until the band is taut.",
      "Stand with feet about hip-width apart and soften your knees.",
      "Push your hips back and hinge forward, letting the band travel behind you.",
      "Lower until you feel your hamstrings stretch while keeping your back flat.",
      "Drive your hips forward to stand tall and squeeze your glutes at the top."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-pull-through.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-pull-through.mp4",
    "videoTitle": "Band Pull Through demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "lower back"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid squatting down instead of hinging back.",
      "Avoid rounding the lower back as you fold forward.",
      "Avoid letting the band pull the hips backward at lockout.",
      "Avoid bending the knees too much and shifting into the quads."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Push hips back",
      "Keep ribs down",
      "Stand tall at top",
      "Squeeze glutes hard"
    ],
    "breathing": "Inhale as you hinge back and exhale as you drive your hips forward to stand.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-band-decline-sit-ups",
    "name": "Band Resisted Decline Sit-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Attach a resistance band securely behind the decline bench.",
      "Lie on the bench with your feet anchored, holding the band at the chest or behind the neck.",
      "Engage your core and perform a sit-up, raising your torso towards your knees.",
      "Control the movement back down to starting position.",
      "Repeat for the desired repetitions."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-decline-sit-ups.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-decline-sit-ups.mp4",
    "videoTitle": "Band Resisted Decline Sit-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "obliques"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid letting band go slack.",
      "Avoid improper anchoring of feet."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep tension in band",
      "Crunch up slowly",
      "Avoid swinging",
      "Exhale on exertion"
    ],
    "breathing": "Exhale as you sit up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0980",
    "name": "Band Seated Leg Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains quadriceps through controlled movement."
    ],
    "instructions": [
      "Sit upright on a sturdy chair with feet flat.",
      "Anchor one end of a band behind the chair leg.",
      "Loop the other end of the band around your ankle.",
      "Raise your lower leg to extend the knee fully.",
      "Lower the leg back down under control; repeat and switch legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-seated-leg-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-seated-leg-extension.mp4",
    "videoTitle": "Band Seated Leg Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quadriceps",
      "vastus medialis",
      "rectus femoris"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the leg.",
      "Avoid allowing the knee to drift or twist.",
      "Avoid arching back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Sit tall",
      "Keep upper leg stationary",
      "Control extension",
      "Do not lock knee at top"
    ],
    "breathing": "Exhale as you extend, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0990",
    "name": "Band Seated Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Sit on the floor with legs straight and loop the band over your feet.",
      "Grab the band handles or ends with both hands, arms extended.",
      "Keep back straight and chest up.",
      "Pull the handles back, driving elbows past your torso and squeezing shoulder blades.",
      "Release slowly to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-seated-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-seated-row.mp4",
    "videoTitle": "Band Seated Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "rhomboids",
      "trapezius",
      "rear deltoids",
      "biceps"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the back.",
      "Avoid using momentum.",
      "Avoid letting band slack between reps."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with elbows",
      "Keep chest up",
      "Squeeze shoulder blades",
      "Don't round your back"
    ],
    "breathing": "Exhale as you row, inhale as you return to start.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-band-warm-up-shoulder-stretch",
    "name": "Band Shoulder Warm-Up Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains deltoids through controlled movement."
    ],
    "instructions": [
      "Stand tall and grip band with hands wider than shoulders.",
      "Hold arms straight, band in front of thighs.",
      "Slowly raise band overhead while keeping arms straight.",
      "Move band behind head and down to lower back.",
      "Reverse the movement to bring band to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-band-warm-up-shoulder-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-band-warm-up-shoulder-stretch.mp4",
    "videoTitle": "Band Shoulder Warm-Up Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "deltoids",
      "rotator cuff",
      "upper trapezius",
      "pectorals"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending arms.",
      "Avoid rushing the movement.",
      "Avoid arching lower back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep arms straight",
      "Move slowly",
      "Stay within pain-free range",
      "Keep posture tall"
    ],
    "breathing": "Breathe naturally throughout stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0002",
    "name": "Band Side Bend",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Anchor the resistance band securely at ground level.",
      "Stand beside the anchor point, feet shoulder-width apart.",
      "Hold the band handle with the outside hand, arm extended alongside your body.",
      "Keeping your torso straight, bend sideways at the waist away from the anchor.",
      "Return to the starting position and repeat for reps, then switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-side-bend.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-side-bend.mp4",
    "videoTitle": "Band Side Bend demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "rectus abdominis",
      "erector spinae"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rotating the torso instead of bending laterally.",
      "Avoid bending forward or backward.",
      "Avoid letting the band snap back.",
      "Avoid using momentum."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep chest up",
      "Don’t rotate hips",
      "Bend directly to the side",
      "Controlled return"
    ],
    "breathing": "Exhale while bending, inhale on the return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0999",
    "name": "Band Standing Calf Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Stand with feet shoulder-width on the band.",
      "Hold band handles by sides or at shoulders for resistance.",
      "Keep torso upright and brace core.",
      "Raise heels to stand on the balls of your feet, contracting calves.",
      "Lower heels back to the floor slowly."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-standing-calf-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-standing-calf-raise.mp4",
    "videoTitle": "Band Standing Calf Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "soleus",
      "tibialis posterior"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid partial reps.",
      "Avoid letting heels drop too quickly.",
      "Avoid leaning forward or backward."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Go all the way up",
      "Pause at the top",
      "Lower slowly",
      "Keep core engaged"
    ],
    "breathing": "Exhale as you rise, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1005",
    "name": "Band Standing Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Attach the band to an anchor around waist height and stand facing away from it.",
      "Hold the band at your chest with both hands and step forward until the band is taut.",
      "Set your feet about hip-width apart and soften your knees.",
      "Brace your midsection and curl your ribs down, bending your torso forward.",
      "Pause briefly at the bottom while keeping your hips mostly still.",
      "Slowly uncurl your torso and return to an upright position under control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-standing-crunch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-standing-crunch.mp4",
    "videoTitle": "Band Standing Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "obliques"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling the band with the arms instead of curling the torso..",
      "Avoid hinging at the hips like a bow instead of rounding into a crunch..",
      "Avoid letting the band snap the torso back upright..",
      "Avoid standing too close to the anchor so the band has no tension.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Ribs down",
      "Curl through your spine",
      "Keep hips still",
      "Move slowly both ways"
    ],
    "breathing": "Exhale as you crunch forward, and inhale as you return to standing.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0988",
    "name": "Band Standing Leg Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Anchor the resistance band behind you at ground level.",
      "Loop the band around one ankle.",
      "Stand on the opposite leg and balance.",
      "Curl your heel toward your glutes by flexing your knee.",
      "Lower leg slowly; repeat and switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-standing-leg-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-standing-leg-curl.mp4",
    "videoTitle": "Band Standing Leg Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "gastrocnemius",
      "gluteus maximus"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting knees move forward.",
      "Avoid using back to assist.",
      "Avoid letting band snap."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep thighs aligned",
      "Stay tall",
      "Squeeze hamstrings",
      "Control descent"
    ],
    "breathing": "Exhale as you curl, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1408",
    "name": "Band Standing Lift",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Anchor the band low near the floor.",
      "Stand side-on to the anchor, feet shoulder-width.",
      "Hold the band handle with both hands at hip level.",
      "Lift and rotate your torso diagonally to the opposite side and above shoulder.",
      "Return to start; repeat, then switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-standing-lift.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-standing-lift.mp4",
    "videoTitle": "Band Standing Lift demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "rectus abdominis",
      "shoulders",
      "hip flexors"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using arms instead of core.",
      "Avoid not rotating torso.",
      "Avoid bending elbows excessively."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep arms mostly straight",
      "Twist from the core",
      "Pivot feet for rotation",
      "Do not hyperextend back"
    ],
    "breathing": "Exhale as you lift/rotate, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1022",
    "name": "Band Standing Rear Delt Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand on the middle of the band with feet about hip-width apart and hold one end in each hand.",
      "Hinge forward at the hips with a soft bend in your knees until your torso leans forward and your arms hang below your shoulders.",
      "Set your shoulders down and keep your chest open with your palms facing each other or slightly inward.",
      "Pull your elbows out and back until your hands reach around lower chest to upper rib level.",
      "Squeeze your rear shoulders and upper back at the top without shrugging.",
      "Lower your hands back down under control until your arms are straight again."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "trapezius",
      "rhomboids",
      "biceps"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid standing too upright and turning it into a regular row.",
      "Avoid shrugging the shoulders toward the ears at the top.",
      "Avoid pulling the hands too low toward the waist.",
      "Avoid rounding the upper or lower back while hinging."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with the elbows",
      "Keep neck long",
      "Chest open, back flat",
      "Don’t shrug up"
    ],
    "breathing": "Inhale as you lower to the start, and exhale as you row the band up.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Band+Standing+Rear+Delt+Row+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-new-band-triceps-pushdown",
    "name": "Band Triceps Pushdown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Anchor the band overhead and stand facing it with a handle or end in each hand.",
      "Bend your elbows to about 90 degrees and pin your upper arms close to your sides.",
      "Brace your torso and press your hands straight down until your elbows fully extend.",
      "Pause briefly at the bottom and squeeze your triceps.",
      "Slowly let the band rise back up until your forearms return to the start position.",
      "Repeat without letting your elbows drift forward or outward."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-triceps-pushdown.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-triceps-pushdown.mp4",
    "videoTitle": "Band Triceps Pushdown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "forearms"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid upper arms swinging forward and back.",
      "Avoid elbows flaring away from the torso.",
      "Avoid leaning body weight onto the band.",
      "Avoid stopping short of full elbow extension."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows pinned to sides",
      "Only move the forearms",
      "Stand tall",
      "Squeeze at lockout"
    ],
    "breathing": "Exhale as you press the band down, and inhale as you return to the start.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1435",
    "name": "Barbell Back Squat",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains quads through controlled movement."
    ],
    "instructions": [
      "Position barbell on upper traps, unrack.",
      "Stand with feet shoulder-width apart.",
      "Descend into squat keeping back neutral.",
      "Lower until thighs parallel or below.",
      "Drive up through heels to standing."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/classic-barbell-squat.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/classic-barbell-squat.mp4",
    "videoTitle": "Barbell Back Squat demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quads",
      "glutes",
      "hamstrings",
      "erector spinae",
      "adductors",
      "core"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid knees caving in.",
      "Avoid rounding lower back.",
      "Avoid heels lifting off floor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest up",
      "Back straight",
      "Drive through heels",
      "Knees track over toes"
    ],
    "breathing": "Inhale lowering, exhale rising.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0025",
    "name": "Barbell Bench Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Lie flat on the bench with your eyes under the bar and plant your feet firmly on the floor.",
      "Grip the bar slightly wider than shoulder width and straighten your arms to unrack it over your chest.",
      "Lower the bar under control to your mid-chest while keeping your wrists stacked over your forearms.",
      "Lightly touch your chest, then press the bar straight up until your arms are fully extended.",
      "Guide the bar back into the rack once you finish the set."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-bench-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-bench-press.mp4",
    "videoTitle": "Barbell Bench Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bar drifts toward the neck or stomach.",
      "Avoid elbows flare straight out from the shoulders.",
      "Avoid wrists bend backward under the bar.",
      "Avoid hips lift off the bench during the press."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive feet into floor",
      "Keep wrists stacked",
      "Touch mid-chest",
      "Press straight up"
    ],
    "breathing": "Inhale as you lower the bar to your chest, and exhale as you press it back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0028",
    "name": "Barbell Clean And Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Advanced",
    "duration": 5,
    "benefits": [
      "Trains quads through controlled movement."
    ],
    "instructions": [
      "Stand with your feet hip- to shoulder-width apart and place the barbell over your midfoot.",
      "Bend at your hips and knees, grip the bar just outside your legs, and set your back flat with your chest up.",
      "Push the floor away and lift the bar, keeping it close to your shins and thighs as you stand.",
      "Explosively extend your hips, knees, and ankles, then shrug and pull yourself under the bar.",
      "Catch the bar on the fronts of your shoulders with elbows forward and stand tall.",
      "Press the bar straight overhead until your arms are locked out and the bar is over your shoulders.",
      "Lower the bar back to your shoulders, then guide it down to the floor under control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-clean-and-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-clean-and-press.mp4",
    "videoTitle": "Barbell Clean And Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quads",
      "hamstrings",
      "glutes",
      "shoulders",
      "triceps"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid starting with the bar too far in front of the feet.",
      "Avoid rounding the lower back when pulling from the floor.",
      "Avoid catching the bar with elbows low and chest collapsed.",
      "Avoid pressing the bar forward instead of overhead."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep the bar close",
      "Drive through the floor",
      "Elbows fast through",
      "Press straight overhead"
    ],
    "breathing": "Inhale and brace before pulling from the floor, then exhale as you press overhead and reset your breath before the next rep.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0030",
    "name": "Barbell Close Grip Bench Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Lie on bench and grasp barbell with close grip.",
      "Unrack and position bar above lower chest.",
      "Lower bar slowly, elbows close to sides.",
      "Touch chest briefly, then press bar to starting position.",
      "Repeat for reps."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "pectorals",
      "anterior deltoid"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid gripping too narrow or wide.",
      "Avoid elbows flaring out.",
      "Avoid bouncing bar on chest."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Tuck elbows",
      "Grip just inside shoulder width",
      "Press through triceps",
      "Control the descent"
    ],
    "breathing": "Exhale pressing up, inhale lowering bar.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Barbell+Close+Grip+Bench+Press+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0031",
    "name": "Barbell Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet hip-width apart and hold the barbell at your thighs with an underhand grip.",
      "Set your shoulders back, brace your torso, and keep your elbows pinned by your sides.",
      "Curl the bar upward by bending your elbows until the bar reaches about shoulder height.",
      "Pause briefly at the top and squeeze your biceps without letting your elbows drift forward.",
      "Lower the bar slowly back to your thighs until your arms are straight."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-curl.mp4",
    "videoTitle": "Barbell Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the torso to start the bar moving.",
      "Avoid letting the elbows drift forward as the bar rises.",
      "Avoid bending the wrists back instead of keeping them neutral.",
      "Avoid dropping the bar quickly on the way down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows stay by your sides",
      "Lift with the biceps",
      "Keep wrists straight",
      "Control the lowering"
    ],
    "breathing": "Exhale as you curl the bar up, and inhale as you lower it back down under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0033",
    "name": "Barbell Decline Bench Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Lie on the decline bench and secure your legs under the pads with your eyes under the bar.",
      "Grip the bar slightly wider than shoulder width and pull your shoulder blades back into the bench.",
      "Unrack the bar and hold it above your lower chest with straight wrists and locked elbows.",
      "Lower the bar under control to your lower chest or upper sternum while keeping your elbows at about a 45-degree angle.",
      "Press the bar straight up until your elbows are extended and the bar returns over your lower chest.",
      "Repeat each rep with the same bar path and controlled tempo."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-decline-bench-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-decline-bench-press.mp4",
    "videoTitle": "Barbell Decline Bench Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing the bar off the chest.",
      "Avoid flaring the elbows straight out to the sides.",
      "Avoid letting the wrists bend back under the bar.",
      "Avoid pressing the bar toward the face instead of over the chest."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive shoulders into bench",
      "Wrists stacked over forearms",
      "Lower to lower chest",
      "Press straight up"
    ],
    "breathing": "Inhale as you lower the bar to your chest, and exhale as you press it back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0038",
    "name": "Barbell Drag Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Stand tall with feet about hip-width apart and hold the barbell with an underhand grip at your thighs.",
      "Pull your shoulders slightly back and keep your elbows behind your torso.",
      "Curl the bar upward by sliding it close along the front of your body as your elbows travel back.",
      "Lift until the bar reaches your upper stomach or lower chest without letting it drift away from you.",
      "Lower the barbell slowly along the same path until your arms are straight again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-drag-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-drag-curl.mp4",
    "videoTitle": "Barbell Drag Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting the bar swing forward away from the body.",
      "Avoid bending the wrists back as the bar rises.",
      "Avoid rocking the torso to start the curl.",
      "Avoid flaring the elbows out to the sides."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep the bar close",
      "Drive elbows back",
      "Chest tall",
      "Control the lowering"
    ],
    "breathing": "Inhale at the bottom, exhale as you drag-curl the bar up, and inhale as you lower it back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0041",
    "name": "Barbell Front Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet hip-width apart and hold the barbell against your thighs with an overhand grip.",
      "Brace your core and keep a soft bend in your elbows.",
      "Raise the barbell straight forward in front of you until it reaches shoulder height.",
      "Pause briefly without shrugging your shoulders.",
      "Lower the barbell back to your thighs with control.",
      "Reset your posture and repeat the movement."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-front-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-front-raise.mp4",
    "videoTitle": "Barbell Front Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "biceps",
      "triceps"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning back to start the lift..",
      "Avoid swinging the barbell with the hips..",
      "Avoid raising the barbell above shoulder height..",
      "Avoid shrugging the shoulders toward the ears.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lift to shoulder height",
      "Keep ribs down",
      "Lead with your hands",
      "Avoid swinging"
    ],
    "breathing": "Exhale as you raise the barbell, and inhale as you lower it back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0042",
    "name": "Barbell Front Squat",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains quads through controlled movement."
    ],
    "instructions": [
      "Rack barbell at collarbone level, elbows up.",
      "Stand with feet shoulder-width apart.",
      "Descend into squat keeping torso upright.",
      "Lower until thighs are parallel to floor.",
      "Drive up through heels to stand."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-front-chest-squat.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-front-chest-squat.mp4",
    "videoTitle": "Barbell Front Squat demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quads",
      "glutes",
      "hamstrings",
      "erector spinae",
      "core"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting elbows drop.",
      "Avoid rounding back.",
      "Avoid heels lifting off floor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows high",
      "Torso upright",
      "Heels down",
      "Keep knees tracking over toes"
    ],
    "breathing": "Inhale when lowering, exhale standing up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0047",
    "name": "Barbell Incline Bench Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Set an incline bench and lie back with your eyes under the bar and your feet flat on the floor.",
      "Grip the bar slightly wider than shoulder width with straight wrists and pull your shoulder blades down and back.",
      "Unrack the bar and hold it above your upper chest with your arms straight.",
      "Lower the bar under control to your upper chest, keeping your elbows slightly tucked from straight out.",
      "Press the bar upward until your arms are straight again, keeping the bar path over your shoulders.",
      "Rack the bar back onto the supports with control after your final rep."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-incline-bench-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-incline-bench-press.mp4",
    "videoTitle": "Barbell Incline Bench Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "shoulders",
      "triceps"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid flaring the elbows straight out to the sides.",
      "Avoid bouncing the bar off the chest.",
      "Avoid lifting the feet or shifting on the bench.",
      "Avoid lowering the bar to the neck or stomach."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive feet into floor",
      "Keep chest up",
      "Wrists stacked over elbows",
      "Press straight up"
    ],
    "breathing": "Inhale as you lower the bar to your chest, and exhale as you press it back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0054",
    "name": "Barbell Lunge",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Set the barbell across your upper back and stand tall with feet hip-width apart.",
      "Brace your core and take a controlled step forward with one foot.",
      "Lower your body until both knees bend and your back knee moves toward the floor.",
      "Keep your front foot flat and your torso upright at the bottom position.",
      "Push through the front foot to stand back up and bring your feet together.",
      "Repeat on the other side, alternating legs each rep."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-lunge.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-lunge.mp4",
    "videoTitle": "Barbell Lunge demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "quadriceps",
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid taking such a short step that the front knee shoots far past the toes..",
      "Avoid leaning the torso forward as you lower..",
      "Avoid letting the front knee cave inward..",
      "Avoid pushing off the back foot instead of driving through the front foot.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Stay tall",
      "Front heel stays down",
      "Track knees over toes",
      "Control the descent"
    ],
    "breathing": "Inhale as you step forward and lower down, then exhale as you push back to standing.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0072",
    "name": "Barbell Prone Incline Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Set an incline bench and lie face down with your chest supported and your feet planted on the floor.",
      "Hold the barbell with an underhand grip about shoulder-width apart and let your arms hang straight down.",
      "Brace your torso against the bench and keep your upper arms still.",
      "Curl the barbell upward by bending your elbows until the bar reaches near the front of your shoulders.",
      "Squeeze your biceps briefly at the top without lifting your chest off the bench.",
      "Lower the barbell under control until your elbows are fully extended again."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the chest off the bench to help the bar up.",
      "Avoid letting the elbows drift forward during the curl.",
      "Avoid using body swing or kicking the legs to create momentum.",
      "Avoid dropping the bar quickly instead of lowering it under control."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows pinned",
      "Curl, don't swing",
      "Chest stays on bench",
      "Control the lowering"
    ],
    "breathing": "Inhale at the bottom, exhale as you curl the bar up, and inhale again as you lower it back down.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Barbell+Prone+Incline+Curl+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0075",
    "name": "Barbell Rear Delt Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand tall holding the barbell with a shoulder-width overhand grip.",
      "Soften your knees and hinge at your hips until your torso is nearly parallel to the floor.",
      "Let the bar hang below your chest with your arms straight and your neck neutral.",
      "Raise the bar out and up by moving your upper arms to the sides until they reach shoulder height.",
      "Pause briefly at the top while keeping your torso still.",
      "Lower the bar under control to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-rear-delt-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-rear-delt-raise.mp4",
    "videoTitle": "Barbell Rear Delt Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "traps",
      "rhomboids"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the lower back as you hinge forward.",
      "Avoid swinging the torso to heave the bar upward.",
      "Avoid shrugging the shoulders toward the ears.",
      "Avoid turning it into a row by bending the elbows too much."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Hinge, don't round",
      "Lead with your elbows",
      "Keep neck neutral",
      "Control the lowering"
    ],
    "breathing": "Inhale as you lower the bar and set your hinge, then exhale as you raise the bar out to the sides.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0082",
    "name": "Barbell Reverse Wrist Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains forearm extensors through controlled movement."
    ],
    "instructions": [
      "Sit on a bench and grasp a barbell with an overhand (pronated) grip.",
      "Rest your forearms on your thighs with wrists hanging just beyond your knees.",
      "Begin with your wrists flexed downward.",
      "Slowly curl your wrists upward, lifting the barbell.",
      "Lower under control to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-reverse-wrist-curl-over-grip.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-reverse-wrist-curl-over-grip.mp4",
    "videoTitle": "Barbell Reverse Wrist Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "forearm extensors",
      "brachioradialis"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using too much weight.",
      "Avoid lifting with elbows or shoulders.",
      "Avoid letting the barbell roll in hands."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep forearms stationary",
      "Use slow, controlled motion",
      "Only wrists should move",
      "Avoid swinging"
    ],
    "breathing": "Exhale as you curl the bar up, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-barbell-seated-behind-head-military-press",
    "name": "Barbell Seated Behind-The-Neck Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Advanced",
    "duration": 5,
    "benefits": [
      "Trains deltoids through controlled movement."
    ],
    "instructions": [
      "Sit on a bench with back support; grip barbell wider than shoulders.",
      "Unrack barbell and hold above your head.",
      "Lower barbell behind your head to just below ear level.",
      "Press barbell back up to the starting position.",
      "Repeat for desired reps, keeping core engaged."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-seated-behind-head-military-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-seated-behind-head-military-press.mp4",
    "videoTitle": "Barbell Seated Behind-The-Neck Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "deltoids",
      "triceps",
      "upper trapezius"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid flaring elbows excessively.",
      "Avoid arching lower back.",
      "Avoid lowering bar too far."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back upright",
      "Don't arch lower back",
      "Lower bar with control",
      "Use full range"
    ],
    "breathing": "Exhale when pressing up, inhale when lowering the bar.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0095",
    "name": "Barbell Shrug",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains traps through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet hip- to shoulder-width apart and hold the barbell in front of your thighs with an overhand grip.",
      "Let your arms hang straight, brace your torso, and keep your chest up.",
      "Lift your shoulders straight up toward your ears without bending your elbows or leaning back.",
      "Pause briefly at the top and squeeze your upper traps.",
      "Lower your shoulders under control until they return to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-shrug.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-shrug.mp4",
    "videoTitle": "Barbell Shrug demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "traps",
      "shoulders"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the elbows to curl the bar upward..",
      "Avoid rolling the shoulders forward or backward at the top..",
      "Avoid leaning back and swinging the torso to move the bar..",
      "Avoid letting the head jut forward as the shoulders rise.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Shoulders straight up",
      "Arms stay long",
      "Chest tall",
      "No rolling"
    ],
    "breathing": "Inhale before each rep, exhale as you shrug your shoulders up, and inhale as you lower back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0104",
    "name": "Barbell Standing Back Wrist Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains forearms through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet about hip-width apart and hold a barbell behind your hips with an overhand grip.",
      "Let the bar rest across your fingers so your knuckles face the floor and your palms face behind you.",
      "Keep your elbows close to your sides and straighten your wrists to lower the bar toward your fingertips.",
      "Curl your wrists upward to roll the bar back into your hands and lift it as high as you can.",
      "Pause briefly at the top, then lower the bar with control back to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-standing-back-wrist-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-standing-back-wrist-curl.mp4",
    "videoTitle": "Barbell Standing Back Wrist Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "forearms",
      "biceps",
      "shoulders"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the bar with the shoulders or torso.",
      "Avoid bending the elbows to lift the bar.",
      "Avoid letting the bar slip too far out of the hands.",
      "Avoid using short, jerky wrist motions."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move only your wrists",
      "Keep elbows pinned back",
      "Use full wrist range",
      "Control the lowering"
    ],
    "breathing": "Inhale as you lower the bar toward your fingertips, and exhale as you curl your wrists up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0116",
    "name": "Barbell Straight Leg Deadlift",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet hip-width apart and hold the barbell in front of your thighs with straight arms.",
      "Soften your knees slightly and brace your midsection.",
      "Push your hips back and lower the bar down your legs while keeping your back flat and your legs nearly straight.",
      "Lower until the bar reaches mid-shin or until you feel a strong hamstring stretch without losing your back position.",
      "Drive your hips forward and stand tall, keeping the bar close to your legs the whole way up.",
      "Finish with your hips locked out and shoulders stacked over your hips."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-straight-leg-deadlift.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-straight-leg-deadlift.mp4",
    "videoTitle": "Barbell Straight Leg Deadlift demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "glutes",
      "lower back"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the knees into a squat as the bar lowers.",
      "Avoid letting the bar drift forward away from the legs.",
      "Avoid rounding the lower back near the bottom.",
      "Avoid jerking the bar off the bottom instead of lifting smoothly."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Hips back, not down",
      "Keep the bar close",
      "Soft knees, flat back",
      "Stand tall and squeeze glutes"
    ],
    "breathing": "Inhale and brace before hinging down, then exhale as you drive your hips forward to stand up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0027",
    "name": "Barbell Underhand Bent-Over Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Stand with feet hip-width apart, barbell on floor.",
      "Bend forward from hips, back straight, grasp bar underhand.",
      "Let bar hang at arm’s length below shoulders.",
      "Row barbell to torso, elbows close to sides.",
      "Lower barbell under control to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-underhand-bent-over-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-underhand-bent-over-row.mp4",
    "videoTitle": "Barbell Underhand Bent-Over Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps",
      "rhomboids",
      "trapezius",
      "rear deltoids"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding lower back.",
      "Avoid flaring elbows excessively.",
      "Avoid using momentum."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back flat",
      "Pull with elbows",
      "Squeeze shoulder blades",
      "Keep wrists neutral"
    ],
    "breathing": "Exhale as you row up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0123",
    "name": "Barbell Wide-Grip Upright Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains deltoids through controlled movement."
    ],
    "instructions": [
      "Stand upright with feet shoulder width apart.",
      "Hold the barbell using a wide, overhand grip.",
      "Let the bar rest in front of your thighs.",
      "Lift the bar straight up toward your chest, elbows out to the sides.",
      "Lower the bar slowly to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/barbell-upright-row-wide-grip.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/barbell-upright-row-wide-grip.mp4",
    "videoTitle": "Barbell Wide-Grip Upright Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "deltoids",
      "trapezius",
      "biceps"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging shoulders excessively.",
      "Avoid using too much momentum.",
      "Avoid hands too close."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbows",
      "Keep bar close to your body",
      "Stop at upper chest",
      "Maintain neutral spine"
    ],
    "breathing": "Exhale as you lift, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0128",
    "name": "Battling Ropes",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Anchor your stance with feet about shoulder-width apart and bend your knees slightly.",
      "Hold one rope end in each hand with your palms facing each other and your arms in front of you.",
      "Brace your core and lift one hand as you lower the other to start the waves.",
      "Keep alternating your arms quickly to send continuous waves down the ropes.",
      "Maintain the slight knee bend and steady torso as you keep the waves even."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/battling-ropes.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/battling-ropes.mp4",
    "videoTitle": "Battling Ropes demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "forearms",
      "core"
    ],
    "equipment": [
      "Rope"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid standing upright with locked knees.",
      "Avoid swinging the whole torso instead of the arms.",
      "Avoid letting the waves become uneven or stop.",
      "Avoid lifting the shoulders up toward the ears."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move arms fast",
      "Keep chest tall",
      "Brace your core",
      "Make even waves"
    ],
    "breathing": "Breathe steadily throughout, exhaling with the arm drive and inhaling as the arms switch.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-crunch-on-bench",
    "name": "Bench Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie flat on a bench with knees bent and feet secured or flat.",
      "Cross your arms over your chest or place hands behind your head.",
      "Engage your core and lift your shoulders towards your knees.",
      "Squeeze at the top and hold briefly.",
      "Lower your upper body back to bench in a controlled manner."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/crunch-on-bench.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/crunch-on-bench.mp4",
    "videoTitle": "Bench Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "obliques"
    ],
    "equipment": [
      "Bench"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling on neck.",
      "Avoid rushing reps.",
      "Avoid lifting too high."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lift with your abs",
      "Keep chin tucked",
      "Don't arch back",
      "Control the motion"
    ],
    "breathing": "Exhale as you lift, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-bench-dips",
    "name": "Bench Dips",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Sit on a bench and place your hands beside your hips, gripping the edge.",
      "Extend your legs out in front with heels on the floor.",
      "Slide your hips off the bench, supporting your weight with your arms.",
      "Lower your body by bending your elbows to about 90 degrees.",
      "Push through your palms to extend your elbows and return to the start."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/bench-dips.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/bench-dips.mp4",
    "videoTitle": "Bench Dips demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "pectorals",
      "anterior deltoids"
    ],
    "equipment": [
      "Bench"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid allowing elbows to flare out.",
      "Avoid shrugging shoulders upward.",
      "Avoid dropping hips too low."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows close to body",
      "Lower slowly and with control",
      "Keep chest tall",
      "Avoid shrugging shoulders"
    ],
    "breathing": "Inhale as you lower down, exhale as you press upward.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0570",
    "name": "Bench Pull-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Place a bench under a pull-up bar.",
      "Grip the bar with hands wider than shoulder-width.",
      "Position feet on the bench for support.",
      "Pull your chest towards the bar, using feet as needed.",
      "Lower yourself slowly to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/bench-pull-ups.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/bench-pull-ups.mp4",
    "videoTitle": "Bench Pull-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps brachii",
      "rhomboids",
      "brachialis",
      "trapezius"
    ],
    "equipment": [
      "Bench and Pull-Up Bar"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using too much leg drive.",
      "Avoid swinging body or kicking feet.",
      "Avoid chin barely reaching bar.",
      "Avoid not controlling descent."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep core engaged",
      "Lead with chest",
      "Pull elbows down and back",
      "Don't let legs push too much"
    ],
    "breathing": "Exhale as you pull up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-3639",
    "name": "Bent Knee Lying Twist on Stability Ball",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Lie on your back with calves on a stability ball.",
      "Extend arms out at your sides for support.",
      "Bend knees at 90 degrees over the ball.",
      "Slowly drop knees to one side, keeping shoulders flat.",
      "Return to center and repeat on the other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/bent-knee-lying-twist-on-stability-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/bent-knee-lying-twist-on-stability-ball.mp4",
    "videoTitle": "Bent Knee Lying Twist on Stability Ball demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "rectus abdominis",
      "glutes"
    ],
    "equipment": [
      "Stability Ball"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting shoulders lift off floor.",
      "Avoid moving too quickly.",
      "Avoid over-twisting hips."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep shoulders grounded",
      "Control the twist",
      "Engage core",
      "Move slowly"
    ],
    "breathing": "Exhale as you twist, inhale returning to center.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-bridge-pose-setu-bandhasana",
    "name": "Bridge Pose (Setu Bandhasana)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Lie on your back with your knees bent and feet hip-width apart.",
      "Place your arms at your sides, palms down.",
      "Press through your heels and lift your hips upward.",
      "Hold the pose, engaging your glutes and core.",
      "Lower your hips back to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-bridge-pose-setu-bandhasana.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-bridge-pose-setu-bandhasana.mp4",
    "videoTitle": "Bridge Pose (Setu Bandhasana) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "spinal erectors",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching the back excessively.",
      "Avoid letting knees fall outward or inward.",
      "Avoid not engaging the core."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Squeeze glutes at the top",
      "Keep knees aligned with hips",
      "Do not overarch lower back",
      "Press evenly through feet"
    ],
    "breathing": "Exhale as you lift hips, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1160",
    "name": "Burpee",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains cardiovascular system through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet about hip-width apart.",
      "Bend your knees, hinge at your hips, and place your hands on the floor in front of your feet.",
      "Jump both feet back to a high plank with your body in a straight line.",
      "Lower your chest to the floor, then press back up to plank.",
      "Jump both feet forward to the outside of your hands.",
      "Drive through your feet and jump straight up, reaching your arms overhead as you leave the floor.",
      "Land softly and go straight into the next rep."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/burpee.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/burpee.mp4",
    "videoTitle": "Burpee demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "cardiovascular system",
      "quadriceps",
      "hamstrings",
      "calves",
      "shoulders",
      "chest"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid hips sagging low in the plank or push-up..",
      "Avoid feet landing too narrow under the body..",
      "Avoid hands placed far in front of the shoulders..",
      "Avoid landing stiff-legged with no knee bend.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep your core braced.",
      "Land softly under control.",
      "Chest up on the jump.",
      "Move as one straight line."
    ],
    "breathing": "Inhale as you drop down and move into plank, then exhale as you press up and jump.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1494",
    "name": "Butterfly Yoga Pose",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains adductors through controlled movement."
    ],
    "instructions": [
      "Sit upright with feet together and knees bent out to sides.",
      "Hold your feet with your hands.",
      "Keep spine tall and shoulders relaxed.",
      "Gently press knees toward the floor.",
      "Hold the position, breathing deeply."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-butterfly-yoga-pose.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-butterfly-yoga-pose.mp4",
    "videoTitle": "Butterfly Yoga Pose demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "adductors",
      "groin",
      "lower back"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the back.",
      "Avoid bouncing knees.",
      "Avoid forcing knees down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep chest tall",
      "Relax the hips",
      "Don't force knees down",
      "Engage core lightly"
    ],
    "breathing": "Breathe evenly throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0974",
    "name": "Cable Close Grip Lat Pulldown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Attach a V-bar or close grip handle to the cable machine.",
      "Sit down and secure your thighs under the pads.",
      "Grasp the handle with a neutral grip, hands parallel.",
      "Pull the handle down to the top of your chest, keeping torso vertical.",
      "Slowly return the handle to the top without locking elbows."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-close-grip-front-lat-pulldown.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-close-grip-front-lat-pulldown.mp4",
    "videoTitle": "Cable Close Grip Lat Pulldown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps brachii",
      "rhomboids",
      "teres major",
      "forearms"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning back excessively.",
      "Avoid using momentum.",
      "Avoid not fully engaging lats.",
      "Avoid rounding shoulders forward."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with the elbows",
      "Keep chest up",
      "Do not swing back",
      "Squeeze lats at bottom"
    ],
    "breathing": "Exhale as you pull down, inhale as you return up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0154",
    "name": "Cable Crossover Reverse Fly",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Set both cable handles to the low pulleys and stand centered between them.",
      "Grab the left handle in your right hand and the right handle in your left hand, then step forward to create tension.",
      "Hinge forward slightly with a soft bend in your knees and keep your chest up and back flat.",
      "Start with your arms angled down and crossed in front of you, elbows slightly bent.",
      "Pull both arms out and back in a wide arc until your hands reach about shoulder height.",
      "Squeeze your rear shoulders and upper back at the end position.",
      "Return the handles slowly to the start without shrugging or changing your torso position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-crossover-reverse-fly.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-crossover-reverse-fly.mp4",
    "videoTitle": "Cable Crossover Reverse Fly demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "rhomboids",
      "trapezius"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid standing fully upright and turning it into a row.",
      "Avoid bending and straightening the elbows during the rep.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid swinging the torso to move the handles."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbows",
      "Keep a soft elbow bend",
      "Chest up, back flat",
      "Don't shrug your shoulders"
    ],
    "breathing": "Inhale as you return the handles to the start, and exhale as you pull your arms out and back.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0175",
    "name": "Cable Kneeling Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Attach a rope handle to the high pulley and kneel facing the machine.",
      "Grab the rope ends and bring your hands beside your head with your elbows slightly forward.",
      "Brace your midsection and keep your hips stacked over your knees.",
      "Curl your ribcage toward your pelvis and bring your elbows down toward your thighs.",
      "Pause briefly in the bottom position while keeping tension on the rope.",
      "Slowly uncurl your spine and return to the start without letting the weight stack slam."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-kneeling-crunch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-kneeling-crunch.mp4",
    "videoTitle": "Cable Kneeling Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "obliques"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling the rope down with the arms instead of curling the torso.",
      "Avoid sitting hips back and turning it into a hip hinge.",
      "Avoid jerking up and letting the weight stack drop between reps.",
      "Avoid lifting the chest too high and losing abdominal tension at the top."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Ribs to hips",
      "Hips stay still",
      "Curl, don't hinge",
      "Keep neck neutral"
    ],
    "breathing": "Exhale as you curl down into the crunch, and inhale as you slowly return to the starting position.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0178",
    "name": "Cable Lateral Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Set the cable at the lowest position and stand side-on to it.",
      "Grab the handle with the outside hand and let your arm hang by your thigh.",
      "Stand tall with a slight bend in your elbow and brace your midline.",
      "Raise your arm out to the side until your hand reaches shoulder height.",
      "Pause briefly without shrugging your shoulder.",
      "Lower the handle back down with control to the start position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-lateral-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-lateral-raise.mp4",
    "videoTitle": "Cable Lateral Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "traps",
      "triceps"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the shoulder up toward the ear.",
      "Avoid swinging the torso to lift the handle.",
      "Avoid turning the raise into a front lift.",
      "Avoid lifting the hand far above shoulder height."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbow",
      "Stop at shoulder height",
      "Keep neck relaxed",
      "Raise with control"
    ],
    "breathing": "Exhale as you raise the handle to the side, and inhale as you lower it back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0186",
    "name": "Cable Lying Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Attach a rope handle to a low cable and place a flat bench in line with the pulley.",
      "Lie face up on the bench with your head closest to the cable and hold the rope with a neutral grip.",
      "Press the rope straight above your chest with your arms fully extended.",
      "Keep your upper arms mostly still and bend your elbows to lower the rope toward your forehead.",
      "Pause briefly when your elbows are deeply bent.",
      "Straighten your elbows to return the rope to the start position above your chest."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-lying-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-lying-triceps-extension.mp4",
    "videoTitle": "Cable Lying Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting the elbows flare wide to the sides.",
      "Avoid drifting the upper arms backward and turning it into a pullover.",
      "Avoid lowering the rope behind the head instead of toward the forehead.",
      "Avoid bouncing out of the bottom instead of controlling the cable."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows stay tucked",
      "Upper arms stay still",
      "Move only at the elbows",
      "Finish with straight arms"
    ],
    "breathing": "Inhale as you lower the rope toward your forehead, and exhale as you straighten your elbows back to the start.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0190",
    "name": "Cable One Arm Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Stand beside the cable machine and hold the handle in one hand with your palm facing up.",
      "Step out until the cable is taut, then stand tall with your elbow tucked against your side.",
      "Curl the handle upward by bending your elbow without letting your upper arm drift forward.",
      "Raise the handle until your forearm is close to your biceps, then briefly squeeze your arm.",
      "Lower the handle slowly until your arm is straight again while keeping tension on the cable.",
      "Complete all reps on one arm, then switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-one-arm-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-one-arm-curl.mp4",
    "videoTitle": "Cable One Arm Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbow swings forward during the curl.",
      "Avoid shoulder shrugs up toward the ear.",
      "Avoid torso leans back to move the weight.",
      "Avoid handle drops quickly on the way down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbow pinned",
      "Palm stays up",
      "Stand tall",
      "Lower with control"
    ],
    "breathing": "Exhale as you curl the handle up, and inhale as you lower it back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0162",
    "name": "Cable One Arm Front Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains anterior deltoid through controlled movement."
    ],
    "instructions": [
      "Attach handle to low pulley and stand facing away from machine.",
      "Grasp handle with one hand, arm by your side.",
      "With a straight arm, raise it forward to shoulder height.",
      "Pause briefly at the top.",
      "Lower back to the start slowly and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-one-arm-forward-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-one-arm-forward-raise.mp4",
    "videoTitle": "Cable One Arm Front Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "anterior deltoid",
      "trapezius",
      "pectoralis major"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid shrugging shoulder.",
      "Avoid overextending at the top."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep core tight",
      "Lift with shoulder, not hand",
      "Don't swing",
      "Control the descent"
    ],
    "breathing": "Exhale as you lift, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-2616",
    "name": "Cable One Arm Lateral Pulldown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Attach a single handle to the high cable pulley.",
      "Sit or stand, arm overhead grasping the handle.",
      "Stabilize your body and engage your core.",
      "Pull handle down to shoulder/upper chest level.",
      "Pause, then return handle slowly."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-one-arm-lateral-pulldown.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-one-arm-lateral-pulldown.mp4",
    "videoTitle": "Cable One Arm Lateral Pulldown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps",
      "rhomboids"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching back excessively.",
      "Avoid letting shoulder roll forward.",
      "Avoid using momentum."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Pull elbow down and in",
      "Don’t shrug shoulders",
      "Keep torso upright",
      "Focus on the lats"
    ],
    "breathing": "Exhale while pulling down, inhale while releasing.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0192",
    "name": "Cable One Arm Lateral Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand sideways to the cable machine and grasp the handle with the outside hand.",
      "Step away until the cable is taut, with your arm down by your side and a slight bend in your elbow.",
      "Brace your torso and keep your shoulders level.",
      "Raise your arm out to the side until your hand reaches about shoulder height.",
      "Pause briefly without shrugging your shoulder.",
      "Lower the handle back down with control to the starting position.",
      "Complete the reps on one side, then switch arms."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-one-arm-lateral-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-one-arm-lateral-raise.mp4",
    "videoTitle": "Cable One Arm Lateral Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "traps",
      "triceps"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the working shoulder toward the ear.",
      "Avoid swinging the torso to start the rep.",
      "Avoid turning the raise into a front raise.",
      "Avoid lifting the hand far above shoulder height."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with the elbow",
      "Keep shoulders level",
      "Raise to shoulder height",
      "Lower with control"
    ],
    "breathing": "Exhale as you raise your arm to the side, and inhale as you lower it back down under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0861",
    "name": "Cable One-Arm Twisting Seated Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Sit on the cable row bench and grasp a single handle with one hand.",
      "Keep back straight and feet planted on the platform.",
      "Pull the handle toward your torso while rotating your shoulder and upper body toward the working side.",
      "Pause and squeeze your back muscles at contraction.",
      "Slowly return arm and torso to the starting position with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-one-arm-twisting-seated-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-one-arm-twisting-seated-row.mp4",
    "videoTitle": "Cable One-Arm Twisting Seated Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "obliques",
      "rhomboids",
      "biceps brachii",
      "posterior deltoid"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid over-rotating.",
      "Avoid using momentum.",
      "Avoid shrugging the shoulder."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Rotate torso with row",
      "Keep chest up",
      "Avoid jerking",
      "Control the return"
    ],
    "breathing": "Exhale as you row and rotate, inhale as you extend and return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0198",
    "name": "Cable Pulldown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Adjust the seat and knee pad so your thighs are held down and you can reach the bar overhead.",
      "Sit tall with your feet flat, grab the bar with an overhand grip just outside shoulder width, and straighten your arms.",
      "Lean back slightly and pull your shoulders down away from your ears.",
      "Drive your elbows down and pull the bar to the top of your chest.",
      "Pause briefly while keeping your chest lifted and your torso still.",
      "Slowly straighten your arms and let the bar rise under control to the start position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-pulldown.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-pulldown.mp4",
    "videoTitle": "Cable Pulldown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling the bar behind the neck.",
      "Avoid swinging the torso backward to start the rep.",
      "Avoid letting the shoulders shrug up at the top.",
      "Avoid stopping short and not fully straightening the arms."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Pull elbows to your ribs",
      "Keep chest tall",
      "Shoulders down, not shrugged",
      "Control the way up"
    ],
    "breathing": "Inhale as the bar rises, and exhale as you pull the bar down to your upper chest.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0203",
    "name": "Cable Rear Delt Row (with rope)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Attach a rope to a low cable pulley and stand facing the machine.",
      "Grab the rope with both hands, step back to create tension, and set your feet about hip-width apart.",
      "Soften your knees and hinge forward slightly with a flat back and arms extended in front of you.",
      "Lead with your elbows and row the rope up toward your upper chest while letting the rope ends separate.",
      "Pause briefly as your elbows travel out and back and your shoulder blades squeeze together.",
      "Lower the rope under control until your arms are extended again without rounding your shoulders."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-rear-delt-row-with-rope.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-rear-delt-row-with-rope.mp4",
    "videoTitle": "Cable Rear Delt Row (with rope) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "trapezius",
      "rhomboids",
      "biceps"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid standing fully upright and turning it into a regular cable row.",
      "Avoid shrugging the shoulders up toward the ears during the pull.",
      "Avoid pulling mostly with the hands and curling the rope in.",
      "Avoid rounding the upper back as the rope returns forward."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with the elbows",
      "Chest up, back flat",
      "Pull shoulders back",
      "Control the return"
    ],
    "breathing": "Inhale as you lower the rope forward, and exhale as you row the rope toward your upper chest.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0194",
    "name": "Cable Rope Overhead Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Attach a rope to a high pulley.",
      "Stand (or kneel) with back facing the machine.",
      "Grasp rope, step forward, and lean slightly.",
      "Keep upper arms still, extend elbows bringing rope forward/upward.",
      "Return to starting position slowly."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-rope-high-pulley-overhead-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-rope-high-pulley-overhead-triceps-extension.mp4",
    "videoTitle": "Cable Rope Overhead Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "deltoids",
      "forearms"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid moving upper arms.",
      "Avoid flaring elbows.",
      "Avoid arching or swinging back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep upper arms stationary",
      "Elbows close",
      "Extend fully",
      "Avoid arching back"
    ],
    "breathing": "Exhale as you extend, inhale as you bend elbows.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0200",
    "name": "Cable Rope Triceps Pushdown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Attach a rope to the high pulley and stand facing the machine.",
      "Grab the rope with both hands, thumbs facing inward.",
      "Keep elbows tucked at your sides and lean slightly forward.",
      "Extend your arms down, splitting the rope at the bottom.",
      "Slowly return to the start without letting elbows flare out."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-pushdown-rope-attachment.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-pushdown-rope-attachment.mp4",
    "videoTitle": "Cable Rope Triceps Pushdown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "anconeus",
      "forearms"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid flaring elbows.",
      "Avoid using momentum.",
      "Avoid not fully extending arms."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows fixed",
      "Split the rope at the bottom",
      "Don’t use your shoulders",
      "Full extension on each rep"
    ],
    "breathing": "Exhale as you push down, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0213",
    "name": "Cable Seated High Row (V-bar)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Sit at the cable row station facing the stack and grasp the V-bar handle with a neutral grip.",
      "Plant your feet, soften your knees, and sit tall with your chest up and arms extended.",
      "Brace your torso and pull your shoulder blades back and down.",
      "Drive your elbows back and out slightly as you row the handle toward your upper stomach or lower chest.",
      "Pause briefly with the handle close to your torso and your shoulders pulled back.",
      "Extend your arms forward under control until your shoulders are stretched, then repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-seated-high-row-v-bar.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-seated-high-row-v-bar.mp4",
    "videoTitle": "Cable Seated High Row (V-bar) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps",
      "rhomboids",
      "rear deltoids"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the lower back as the handle moves forward.",
      "Avoid leaning far back and using body swing to pull.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid pulling with the arms only and not moving the shoulder blades."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest up",
      "Lead with the elbows",
      "Squeeze shoulder blades",
      "Control the return"
    ],
    "breathing": "Inhale as you extend your arms forward, and exhale as you row the handle toward your torso.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0226",
    "name": "Cable Standing Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Set a cable at the high pulley and stand facing away from the machine.",
      "Hold the attachment by the sides of your head with both hands and bend your knees slightly.",
      "Brace your midsection and keep your hips mostly still.",
      "Curl your ribcage down toward your pelvis, bringing your elbows toward your thighs.",
      "Pause briefly in the bottom position and squeeze your abs.",
      "Slowly uncurl your torso back to the start without letting the weight stack slam."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-standing-crunch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-standing-crunch.mp4",
    "videoTitle": "Cable Standing Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "obliques"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid hinging forward at the hips instead of curling the spine.",
      "Avoid pulling the attachment down with the arms.",
      "Avoid standing too upright and barely moving the torso.",
      "Avoid letting the weight yank the torso back up."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Ribs to hips",
      "Keep hips still",
      "Curl, don't hinge",
      "Brace your abs"
    ],
    "breathing": "Inhale at the top, exhale as you curl down, and inhale again as you return under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1269",
    "name": "Cable Standing Fly",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Attach handles to both high pulleys.",
      "Stand centered between pulleys, grasp handles in each hand.",
      "Step forward into a staggered stance, arms outstretched.",
      "With elbows slightly bent, bring handles together in front of chest.",
      "Return slowly to starting position, feeling the stretch in the chest."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-standing-fly-crossover-fly.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-standing-fly-crossover-fly.mp4",
    "videoTitle": "Cable Standing Fly demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "anterior deltoids",
      "biceps brachii"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid over-extending arms.",
      "Avoid letting elbows lock.",
      "Avoid rounding the back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbows",
      "Slight bend at elbows",
      "Keep chest up",
      "Don’t let shoulders roll forward"
    ],
    "breathing": "Exhale as you bring hands together, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0229",
    "name": "Cable Standing Inner Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Set a cable handle to the lowest position and stand facing the machine.",
      "Grab the handle with one hand using an underhand grip and let your arm hang straight by your side.",
      "Step back until the cable is taut, then stand tall with your feet about hip-width apart.",
      "Keep your elbow pinned near your side and curl the handle up toward your shoulder.",
      "Squeeze your biceps at the top without letting your upper arm drift forward.",
      "Lower the handle slowly until your arm is straight again, then repeat before switching sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-standing-inner-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-standing-inner-curl.mp4",
    "videoTitle": "Cable Standing Inner Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbow drifts forward during the curl.",
      "Avoid torso rocks back to move the weight.",
      "Avoid wrist bends excessively instead of staying neutral.",
      "Avoid letting the handle drop quickly on the way down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbow by your side",
      "Curl, don't swing",
      "Stand tall",
      "Control the lowering"
    ],
    "breathing": "Exhale as you curl the handle up, and inhale as you lower it back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0230",
    "name": "Cable Standing Lift",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Set the cable handle to a low position and stand side-on to the machine with your feet about shoulder-width apart.",
      "Hold the handle with both hands near the hip closest to the machine and straighten your arms with a soft bend in the elbows.",
      "Brace your core and turn your chest slightly toward the handle without rounding your back.",
      "Pull the handle diagonally up and across your body toward the opposite shoulder by rotating your torso and lifting your arms together.",
      "Pause briefly at the top with your hips mostly facing forward and your arms extended.",
      "Lower the handle back along the same diagonal path to the starting hip under control.",
      "Complete all reps on one side, then turn around and repeat on the other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-standing-lift.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-standing-lift.mp4",
    "videoTitle": "Cable Standing Lift demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "obliques",
      "lower back"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the elbows and turning it into an arm pull.",
      "Avoid twisting the knees inward instead of rotating the torso.",
      "Avoid leaning back or arching the lower back at the top.",
      "Avoid letting the weight snap back down without control."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Brace your core",
      "Rotate through your torso",
      "Keep arms long",
      "Control the return"
    ],
    "breathing": "Inhale at the start, exhale as you lift and rotate across the body, then inhale as you return under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0231",
    "name": "Cable Standing One Arm Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Stand side-on to the cable machine and grasp the handle with one hand.",
      "Step away until the cable is taut, then raise your upper arm so it stays roughly parallel to the floor.",
      "Bend your elbow to bring the handle toward the side of your head while keeping your upper arm still.",
      "Extend your elbow to press the handle away until your arm is straight.",
      "Pause briefly with your triceps tight, then return under control.",
      "Complete all reps on one side, then switch arms."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-standing-one-arm-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-standing-one-arm-triceps-extension.mp4",
    "videoTitle": "Cable Standing One Arm Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting the elbow drift up and down during the rep.",
      "Avoid turning the torso to help move the handle.",
      "Avoid dropping the upper arm instead of keeping it level.",
      "Avoid using momentum and snapping the cable back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbow still",
      "Upper arm stays level",
      "Straighten the arm fully",
      "Move only at elbow"
    ],
    "breathing": "Inhale as you bend your elbow and bring the handle in; exhale as you straighten your arm.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0238",
    "name": "Cable Straight Arm Pulldown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Attach a straight bar to a high cable pulley and face the machine.",
      "Grab the bar with an overhand grip, step back slightly, and hinge forward a little at the hips.",
      "Start with your arms straight in front of you at shoulder height and your torso braced.",
      "Pull the bar down in a wide arc toward your thighs without bending your elbows.",
      "Squeeze your lats at the bottom with the bar close to your hips.",
      "Raise the bar back up slowly to shoulder height while keeping your arms long and your torso still."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-straight-arm-pulldown.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-straight-arm-pulldown.mp4",
    "videoTitle": "Cable Straight Arm Pulldown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "shoulders",
      "biceps"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the elbows and turning it into a triceps pressdown.",
      "Avoid leaning back and using body swing to move the bar.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid letting the bar drift away from the body at the bottom."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Arms long, elbows soft",
      "Pull with your lats",
      "Ribs down, core tight",
      "Stop at your thighs"
    ],
    "breathing": "Inhale as the bar rises to the start, and exhale as you pull it down toward your thighs.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1723",
    "name": "Cable Triceps Pushdown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Stand facing the cable stack with attachment at high position.",
      "Grip the bar or rope with both hands.",
      "Keep elbows tight to your body.",
      "Push the attachment down until arms are fully extended.",
      "Return slowly to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-triceps-pushdown.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-triceps-pushdown.mp4",
    "videoTitle": "Cable Triceps Pushdown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "anconeus",
      "forearms"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using too much weight.",
      "Avoid letting elbows flare out.",
      "Avoid leaning over the bar."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lock elbows at sides",
      "Control the movement",
      "Don’t let elbows drift",
      "Squeeze triceps at the bottom"
    ],
    "breathing": "Exhale as you push down, inhale as you return up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0862",
    "name": "Cable Twist (up-down)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Set the cable handle at about shoulder height and stand sideways to the machine with feet hip-width apart.",
      "Grab the handle with both hands and extend your arms in front of your chest with a soft bend in your elbows.",
      "Brace your core and rotate your torso away from the machine while guiding the handle diagonally down across your body.",
      "Keep your hips mostly still and finish with your hands near the outside of your opposite hip.",
      "Control the handle back to the start, then repeat all reps before switching sides or reverse the path to move from low to high."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-twist-up-down.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-twist-up-down.mp4",
    "videoTitle": "Cable Twist (up-down) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "obliques",
      "lower back"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid turning the hips and feet with the cable.",
      "Avoid bending and straightening the elbows to move the weight.",
      "Avoid letting the cable yank the torso back.",
      "Avoid shrugging the shoulders toward the ears."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Rotate through your ribs",
      "Keep hips quiet",
      "Move on a diagonal",
      "Brace before you twist"
    ],
    "breathing": "Exhale as you rotate and pull the handle across your body; inhale as you return under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1378",
    "name": "Calf Stretch with Rope",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Sit on the floor with one leg extended.",
      "Loop a rope or band around the ball of your foot.",
      "Hold ends of rope and gently pull your foot toward you.",
      "Keep knee straight for a deeper stretch.",
      "Hold the stretch and then switch legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-calf-stretch-with-rope.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-calf-stretch-with-rope.mp4",
    "videoTitle": "Calf Stretch with Rope demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the knee.",
      "Avoid jerking the rope.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep knee extended",
      "Pull gently",
      "Don’t bounce",
      "Relax into stretch"
    ],
    "breathing": "Breathe deeply and relax throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1599",
    "name": "Calf Stretch with Strap",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Sit with legs extended on the floor.",
      "Loop a strap around the ball of one foot.",
      "Hold strap ends and gently pull foot towards you.",
      "Keep the knee straight and hold for desired time.",
      "Switch sides and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-calf-stretch-with-strap.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-calf-stretch-with-strap.mp4",
    "videoTitle": "Calf Stretch with Strap demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "soleus"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending knee.",
      "Avoid pulling too hard.",
      "Avoid letting back round."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep knee straight",
      "Flex foot toward you",
      "Gentle pull, avoid jerking",
      "Sit tall"
    ],
    "breathing": "Breathe deeply and steadily throughout stretch; exhale gently as you deepen the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0248",
    "name": "Cambered Bar Lying Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains upper back through controlled movement."
    ],
    "instructions": [
      "Place a barbell on the floor under the end of a flat bench and lie face down so your chest is supported with your arms hanging straight down.",
      "Plant your feet on the floor, brace your midsection, and grab the bar with an overhand grip slightly wider than shoulder width.",
      "Lift the bar clear of the floor and let it hang directly below your shoulders with your neck neutral.",
      "Pull the bar up toward the underside of the bench or lower chest by driving your elbows back.",
      "Pause briefly at the top and squeeze your shoulder blades together.",
      "Lower the bar under control until your arms are straight and the bar returns just above the floor."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cambered-bar-lying-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cambered-bar-lying-row.mp4",
    "videoTitle": "Cambered Bar Lying Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper back",
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the chest off the bench to move the bar.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid yanking the bar off the floor with momentum.",
      "Avoid flaring the elbows straight out to the sides."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest stays on bench",
      "Pull elbows back",
      "Squeeze shoulder blades",
      "Keep neck neutral"
    ],
    "breathing": "Inhale as you lower the bar and exhale as you pull it up toward your chest.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-cardio-exercises",
    "name": "Cardio Exercise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains cardiovascular system through controlled movement."
    ],
    "instructions": [
      "Select a cardio activity (running, jumping jacks, etc).",
      "Warm up for 3-5 minutes.",
      "Perform the chosen activity at a sustainable pace.",
      "Maintain movement for set time or rounds.",
      "Cool down and stretch afterwards."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cardio-exercises.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cardio-exercises.mp4",
    "videoTitle": "Cardio Exercise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "cardiovascular system",
      "varies by movement"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid overexerting too soon.",
      "Avoid neglecting form.",
      "Avoid ignoring proper warm-up or cool-down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep chest up",
      "Engage core",
      "Use full range of motion",
      "Breathe steadily"
    ],
    "breathing": "Breathe rhythmically; exhale on exertion, inhale during lower intensity.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-cardio-exercises-machine",
    "name": "Cardio Machine Exercise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains cardiovascular system through controlled movement."
    ],
    "instructions": [
      "Choose your preferred cardio machine (treadmill, bike, etc).",
      "Adjust resistance, incline, and settings as desired.",
      "Begin with a brief warm-up.",
      "Perform cardio at steady or variable intensity.",
      "Cool down after session."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cardio-exercises-machine.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cardio-exercises-machine.mp4",
    "videoTitle": "Cardio Machine Exercise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "cardiovascular system",
      "varies by machine"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid slouching or poor posture.",
      "Avoid using excessive resistance or speed.",
      "Avoid neglecting warm-up or cool-down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Maintain upright posture",
      "Relax shoulders",
      "Use full range of motion",
      "Control your breathing"
    ],
    "breathing": "Breathe rhythmically according to intensity; exhale during exertion, inhale during recovery.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-cardio-exercises-machines",
    "name": "Cardio Machine Workouts",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains cardiovascular system through controlled movement."
    ],
    "instructions": [
      "Select a cardio machine suitable for your fitness level.",
      "Adjust settings such as resistance, speed, and incline as desired.",
      "Begin movement, focusing on steady pace and good posture.",
      "Continue for your planned duration, monitoring intensity.",
      "Cool down gradually and safely exit the machine."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "cardiovascular system",
      "varies by machine (legs, glutes, arms)"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid poor posture.",
      "Avoid jumping on or off quickly.",
      "Avoid overexerting too quickly."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Maintain upright posture",
      "Use full range of motion",
      "Monitor intensity",
      "Keep steady pace"
    ],
    "breathing": "Breathe steadily throughout the workout.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Cardio+Machine+Workouts+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-chest-dips",
    "name": "Chest Dips",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Grip parallel bars and lift to start.",
      "Lean torso forward and bend elbows.",
      "Lower until upper arms are parallel to floor.",
      "Pause at the bottom, feeling the stretch.",
      "Push up through palms, returning to start."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/chest-dips.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/chest-dips.mp4",
    "videoTitle": "Chest Dips demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "triceps",
      "anterior deltoids"
    ],
    "equipment": [
      "Parallel Bars"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid staying too upright (triceps focus).",
      "Avoid going too deep.",
      "Avoid flaring elbows excessively."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lean forward",
      "Keep elbows out to sides",
      "Descend under control",
      "Avoid locking elbows at top"
    ],
    "breathing": "Inhale as you lower, exhale as you press up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-chest-lift-with-rotation",
    "name": "Chest Lift with Rotation",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie on your back, knees bent, feet flat on floor.",
      "Place hands behind head, elbows wide.",
      "Engage core and lift head, neck, and shoulders off mat.",
      "Rotate torso to one side while lifting.",
      "Return to center and lower down; repeat on alternate side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/chest-lift-with-rotation.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/chest-lift-with-rotation.mp4",
    "videoTitle": "Chest Lift with Rotation demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "obliques",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling on neck.",
      "Avoid using arms to assist.",
      "Avoid lifting too high.",
      "Avoid not engaging core."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Twist from core",
      "Don't pull on neck",
      "Elbows wide",
      "Exhale on lift"
    ],
    "breathing": "Exhale as you lift and rotate, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-chin-to-chest-stretch",
    "name": "Chin-to-Chest Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains neck flexors through controlled movement."
    ],
    "instructions": [
      "Sit or stand with a straight back.",
      "Gently lower your chin toward your chest.",
      "Relax your shoulders and feel the stretch along your neck.",
      "Hold the position for 15-30 seconds.",
      "Slowly return to neutral."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-chin-to-chest-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-chin-to-chest-stretch.mp4",
    "videoTitle": "Chin-to-Chest Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "neck flexors",
      "upper trapezius"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing the stretch.",
      "Avoid tensing shoulders.",
      "Avoid overstretching the neck."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move slowly",
      "Keep shoulders relaxed",
      "Do not force the stretch",
      "Hold gently"
    ],
    "breathing": "Breathe deeply and evenly throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0253",
    "name": "Chin-ups (narrow parallel grip)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains upper back through controlled movement."
    ],
    "instructions": [
      "Grab the parallel handles with a narrow neutral grip and hang with your arms straight.",
      "Cross your ankles or keep your legs still, then brace your midline and pull your shoulders down away from your ears.",
      "Pull your elbows down and back to lift your chest toward your hands.",
      "Keep pulling until your chin rises above your hands or handles.",
      "Lower yourself under control until your arms are straight again.",
      "Pause briefly at the bottom without relaxing your shoulders, then repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/chin-ups-narrow-parallel-grip.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/chin-ups-narrow-parallel-grip.mp4",
    "videoTitle": "Chin-ups (narrow parallel grip) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper back",
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Pull-Up Bar"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the shoulders up toward the ears while pulling..",
      "Avoid swinging the legs or kipping to get upward..",
      "Avoid stopping short with the chin below the hands..",
      "Avoid dropping quickly to the bottom without control.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive elbows to ribs",
      "Chest up to handles",
      "Keep shoulders down",
      "Lower with control"
    ],
    "breathing": "Inhale at the bottom before you pull, exhale as you lift yourself up, and inhale again as you lower under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-close-feet-leg-press",
    "name": "Close Feet Leg Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains quadriceps through controlled movement."
    ],
    "instructions": [
      "Sit in the leg press machine with feet close together on the platform.",
      "Adjust seat and foot placement for comfort and safety.",
      "Release safety handles and grip the handles for support.",
      "Extend your knees to press the weight upward.",
      "Lower platform slowly back to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/close-feet-leg-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/close-feet-leg-press.mp4",
    "videoTitle": "Close Feet Leg Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quadriceps",
      "gluteus maximus",
      "adductors",
      "hamstrings"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting knees collapse inward.",
      "Avoid allowing heels to lift.",
      "Avoid shortening range of motion."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep knees aligned with toes",
      "Do not lock out knees",
      "Lower with control",
      "Keep back and hips against pad"
    ],
    "breathing": "Exhale as you press up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-2987",
    "name": "Close Grip Chin-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Grab the pull-up bar with an underhand grip, hands shoulder-width or slightly closer.",
      "Hang at full arm extension, engage your core and back.",
      "Pull your chest towards the bar by driving your elbows down and back.",
      "Clear the bar with your chin, pause briefly at the top.",
      "Lower yourself with control until arms are fully extended."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/close-grip-chin-up.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/close-grip-chin-up.mp4",
    "videoTitle": "Close Grip Chin-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps brachii",
      "rhomboids",
      "brachialis"
    ],
    "equipment": [
      "Pull-Up Bar"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid flaring elbows out.",
      "Avoid partial range of motion."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Squeeze shoulder blades",
      "Drive elbows down",
      "Keep core tight",
      "Avoid swinging"
    ],
    "breathing": "Exhale as you pull up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0259",
    "name": "Close-Grip Push-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Begin in a plank position with hands close together under your chest.",
      "Keep your core tight and body in a straight line.",
      "Lower your chest toward the hands, elbows tucked by your sides.",
      "Pause briefly at the bottom without touching the floor.",
      "Press up to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/close-grip-push-ups.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/close-grip-push-ups.mp4",
    "videoTitle": "Close-Grip Push-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "pectoralis major",
      "anterior deltoid",
      "core stabilizers"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting elbows flare.",
      "Avoid sagging hips.",
      "Avoid hands too wide."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Tuck elbows",
      "Keep hands under chest",
      "Maintain straight body",
      "Squeeze triceps at the top"
    ],
    "breathing": "Inhale as you lower down, exhale as you push up.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-commando-pull-up",
    "name": "Commando Pull-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Advanced",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Stand under a pull-up bar and grip it with hands facing each other, one in front of the other.",
      "Hang with your body turned so the bar is directly in front of your face.",
      "Brace your core and pull up, bringing your head to one side of the bar.",
      "Lower yourself under control back to the starting position.",
      "Repeat, bringing your head to the opposite side on the next rep."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/commando-pull-up.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/commando-pull-up.mp4",
    "videoTitle": "Commando Pull-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps brachii",
      "rhomboids",
      "forearms",
      "obliques",
      "trapezius"
    ],
    "equipment": [
      "Pull-Up Bar"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid losing control at bottom.",
      "Avoid letting body swing.",
      "Avoid not clearing chin to side.",
      "Avoid uneven pull strength."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep body tight",
      "Alternate sides",
      "Control descent",
      "Avoid swinging"
    ],
    "breathing": "Exhale as you pull up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0301",
    "name": "Decline Dumbbell Bench Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Set a bench to a 45-degree decline angle.",
      "Secure feet, lie back holding dumbbells over chest.",
      "Lower dumbbells to the sides of your chest.",
      "Pause at the bottom.",
      "Press weights back to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/decline-dumbbell-bench-press-45-degree.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/decline-dumbbell-bench-press-45-degree.mp4",
    "videoTitle": "Decline Dumbbell Bench Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "triceps brachii",
      "anterior deltoids"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid dropping elbows too low.",
      "Avoid using uneven range.",
      "Avoid arching lower back.",
      "Avoid rushed reps."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Control lowering phase",
      "Do not let elbows flare",
      "Keep wrists straight",
      "Press through the heels"
    ],
    "breathing": "Inhale as you lower the dumbbells, exhale as you press up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0302",
    "name": "Decline Dumbbell Fly",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Set bench to 45-degree decline, secure feet.",
      "Lie back, arms extended above chest, slight bend in elbows.",
      "Lower dumbbells in a wide arc to sides.",
      "Pause at bottom for a stretch.",
      "Return dumbbells to starting position, squeezing chest."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "anterior deltoids",
      "biceps brachii"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid straightening arms.",
      "Avoid dropping dumbbells too low.",
      "Avoid using too much weight.",
      "Avoid rushing the rep."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Arms slightly bent",
      "Big arc motion",
      "Don't overstretch",
      "Squeeze at top"
    ],
    "breathing": "Inhale as you open arms, exhale as you bring weights together.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Decline+Dumbbell+Fly+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1274",
    "name": "Deep Push-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Place hands on elevated surfaces shoulder-width apart.",
      "Assume a plank position with tight core and straight body.",
      "Lower your chest between your hands, dipping below hand level.",
      "Pause at the bottom, feeling a deep stretch in the chest.",
      "Push up powerfully until arms are extended."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/deep-push-ups.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/deep-push-ups.mp4",
    "videoTitle": "Deep Push-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "triceps brachii",
      "anterior deltoids",
      "core"
    ],
    "equipment": [
      "Stable Push-Up Supports"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid sagging hips.",
      "Avoid flaring elbows.",
      "Avoid not going deep enough.",
      "Avoid letting shoulders round."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows at 45 degrees",
      "Lower chest below hands",
      "Maintain a straight line",
      "Engage your core"
    ],
    "breathing": "Inhale as you lower down, exhale as you push up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0284",
    "name": "Donkey Calf Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Stand with the balls of your feet on the edge of a step or block and let your heels hang off.",
      "Hinge forward at your hips and place your hands on a stable support for balance.",
      "Keep your knees slightly bent and lower your heels until you feel a stretch in your calves.",
      "Press through the balls of your feet and lift your heels as high as you can.",
      "Pause briefly at the top while staying balanced.",
      "Lower your heels back down with control and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/donkey-calf-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/donkey-calf-raise.mp4",
    "videoTitle": "Donkey Calf Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "hamstrings",
      "glutes"
    ],
    "equipment": [
      "Stable Support"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing at the bottom instead of lowering under control.",
      "Avoid rolling the ankles inward or outward.",
      "Avoid using the hands to push the body up.",
      "Avoid cutting the range short and not dropping the heels."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lift heels straight up",
      "Move through full range",
      "Press through big toe",
      "Lower with control"
    ],
    "breathing": "Inhale as you lower your heels, and exhale as you press up onto the balls of your feet.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0361",
    "name": "Dumbbell Alternating Shoulder Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains deltoids through controlled movement."
    ],
    "instructions": [
      "Hold dumbbells at shoulder level, palms facing forward.",
      "Brace your core and press one dumbbell overhead until arm is fully extended.",
      "Lower to shoulder height as you press the opposite dumbbell overhead.",
      "Continue alternating arms with each rep.",
      "Maintain upright posture and avoid arching back."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-alternate-shoulder-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-alternate-shoulder-press.mp4",
    "videoTitle": "Dumbbell Alternating Shoulder Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "deltoids",
      "triceps",
      "upper chest",
      "trapezius"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning to side.",
      "Avoid pressing both at once.",
      "Avoid shrugging shoulders."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "No arching",
      "Core tight",
      "Elbow under wrist",
      "Smooth transition"
    ],
    "breathing": "Exhale pressing up, inhale lowering down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-2137",
    "name": "Dumbbell Arnold Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Sit tall on a bench with back support and plant your feet on the floor.",
      "Hold a dumbbell in each hand in front of your shoulders with palms facing you and elbows bent.",
      "Brace your midline and press the dumbbells upward while rotating your palms outward.",
      "Finish overhead with arms straight and palms facing forward.",
      "Lower the dumbbells under control while rotating your palms back toward you.",
      "Return to the start with dumbbells in front of your shoulders and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-arnold-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-arnold-press.mp4",
    "videoTitle": "Dumbbell Arnold Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "triceps",
      "upper chest"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching the lower back as the dumbbells go overhead.",
      "Avoid letting the elbows flare straight out at the bottom.",
      "Avoid pressing the dumbbells up without rotating the hands.",
      "Avoid lowering the dumbbells too fast and losing control."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Press and rotate smoothly",
      "Keep ribs down",
      "Wrists stacked over elbows",
      "Finish biceps by ears"
    ],
    "breathing": "Inhale at the bottom, exhale as you press and rotate overhead, then inhale as you lower back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0364",
    "name": "Dumbbell Behind-the-Back Wrist Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains forearms through controlled movement."
    ],
    "instructions": [
      "Stand with dumbbell held behind your back, arm straight, palm facing backward.",
      "Allow the dumbbell to roll down your fingers slightly.",
      "Flex your wrist to curl the dumbbell up.",
      "Squeeze at the top of the movement.",
      "Lower the weight back down slowly."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-behind-back-wrist-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-behind-back-wrist-curl.mp4",
    "videoTitle": "Dumbbell Behind-the-Back Wrist Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "forearms",
      "flexor carpi radialis",
      "flexor carpi ulnaris"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using arm instead of wrist.",
      "Avoid incomplete range.",
      "Avoid jerking movement."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Wrist only",
      "Don’t swing arm",
      "Full wrist flexion",
      "Controlled lowering"
    ],
    "breathing": "Exhale during curl, inhale lowering down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0293",
    "name": "Dumbbell Bent-Over Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Stand with feet shoulder-width apart holding dumbbells.",
      "Hinge at hips, keeping back flat and chest up.",
      "Let arms hang straight down, palms facing each other.",
      "Pull dumbbells to your sides, elbows close to body.",
      "Lower the weights under control to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-bent-over-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-bent-over-row.mp4",
    "videoTitle": "Dumbbell Bent-Over Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "rhomboids",
      "trapezius",
      "posterior deltoids",
      "biceps brachii"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the back.",
      "Avoid jerking the weights.",
      "Avoid not fully extending arms.",
      "Avoid using biceps too much."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Flat back",
      "Lead with elbows",
      "Engage core",
      "Squeeze shoulder blades"
    ],
    "breathing": "Exhale as you row up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0294",
    "name": "Dumbbell Biceps Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Stand tall with a dumbbell in each hand, arms at your sides, and palms facing forward.",
      "Brace your torso and keep your elbows close to your ribs.",
      "Curl both dumbbells up toward your shoulders without letting your upper arms swing forward.",
      "Pause briefly at the top and squeeze your biceps.",
      "Lower the dumbbells back down under control until your arms are straight."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-biceps-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-biceps-curl.mp4",
    "videoTitle": "Dumbbell Biceps Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the torso to start the curl.",
      "Avoid letting the elbows drift forward as the weights rise.",
      "Avoid using partial range and not lowering fully.",
      "Avoid bending the wrists back instead of keeping them neutral."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows pinned to sides",
      "Curl, don't swing",
      "Squeeze at the top",
      "Lower with control"
    ],
    "breathing": "Exhale as you curl the dumbbells up, and inhale as you lower them back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0296",
    "name": "Dumbbell Close-Grip Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Lie flat on a bench with a dumbbell in each hand.",
      "Hold dumbbells together above chest, palms in.",
      "Lower dumbbells toward sternum, elbows tight to torso.",
      "Pause when elbows reach 90 degrees.",
      "Press dumbbells back up by extending arms."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-close-grip-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-close-grip-press.mp4",
    "videoTitle": "Dumbbell Close-Grip Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "pectoralis major",
      "anterior deltoids"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid flaring elbows out.",
      "Avoid letting dumbbells drift apart.",
      "Avoid arching back excessively.",
      "Avoid lowering weights too far."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows close",
      "Touch dumbbells together",
      "Press through palms",
      "Own the descent"
    ],
    "breathing": "Inhale as you lower the dumbbells, exhale as you press up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0297",
    "name": "Dumbbell Concentration Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Sit on a bench with your feet flat and knees apart, holding a dumbbell in one hand.",
      "Lean forward slightly and brace the back of your upper arm against the inside of your same-side thigh near the knee.",
      "Let your arm hang straight down with your palm facing up and your wrist neutral.",
      "Curl the dumbbell toward your same-side shoulder without moving your upper arm.",
      "Squeeze your biceps at the top when your forearm is nearly vertical.",
      "Lower the dumbbell slowly until your elbow is fully extended, then repeat and switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-concentration-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-concentration-curl.mp4",
    "videoTitle": "Dumbbell Concentration Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the elbow off the thigh during the curl.",
      "Avoid swinging the torso to help raise the dumbbell.",
      "Avoid cutting the rep short and not fully lowering.",
      "Avoid bending the wrist back instead of keeping it neutral."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbow glued to thigh",
      "Curl only at the elbow",
      "Palm stays facing up",
      "Lower with control"
    ],
    "breathing": "Inhale as you lower the dumbbell and exhale as you curl it up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0298",
    "name": "Dumbbell Cross Body Hammer Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Stand tall holding a dumbbell in each hand at your sides with your palms facing inward.",
      "Brace your torso and keep your elbows pinned close to your ribs.",
      "Curl one dumbbell diagonally across your body toward the opposite shoulder without swinging.",
      "Pause briefly near shoulder height while keeping your wrist straight and palm facing inward.",
      "Lower the dumbbell back to your side under control.",
      "Repeat on the other arm, alternating sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-cross-body-hammer-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-cross-body-hammer-curl.mp4",
    "videoTitle": "Dumbbell Cross Body Hammer Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the torso or leaning back to lift the dumbbell.",
      "Avoid letting the elbow drift forward away from the ribs.",
      "Avoid twisting the wrist so the palm turns up at the top.",
      "Avoid dropping the dumbbell quickly instead of lowering with control."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows stay tucked",
      "Curl across, not straight up",
      "Keep wrists neutral",
      "Don't swing the weight"
    ],
    "breathing": "Exhale as you curl the dumbbell across your body, and inhale as you lower it back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0300",
    "name": "Dumbbell Deadlift",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet hip- to shoulder-width apart, holding a dumbbell in each hand in front of your thighs.",
      "Brace your midsection, pull your shoulders back, and keep your arms straight.",
      "Push your hips back and bend your knees slightly as you slide the dumbbells down close to your legs.",
      "Lower until the dumbbells reach around mid-shin or just below your knees while keeping your back flat.",
      "Drive through your feet and push your hips forward to stand back up with the dumbbells at your thighs.",
      "Finish tall with your hips and knees straight, then repeat the hinge."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-deadlift.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-deadlift.mp4",
    "videoTitle": "Dumbbell Deadlift demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "lower back"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the lower back as the dumbbells lower.",
      "Avoid letting the dumbbells drift far in front of the legs.",
      "Avoid squatting straight down instead of hinging the hips back.",
      "Avoid locking the knees rigid or overbending them."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Hips back first",
      "Keep dumbbells close",
      "Chest proud",
      "Stand tall at top"
    ],
    "breathing": "Inhale as you lower the dumbbells with control, and exhale as you drive through your feet to stand up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0308",
    "name": "Dumbbell Fly",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Lie flat on a bench holding a dumbbell in each hand, and plant your feet on the floor.",
      "Press the dumbbells above your chest with your palms facing each other and soften your elbows slightly.",
      "Lower both arms out to the sides in a wide arc until your elbows reach about chest level.",
      "Pause briefly at the bottom while keeping the same elbow bend.",
      "Squeeze your chest and bring the dumbbells back together over your chest along the same arc."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-fly.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-fly.mp4",
    "videoTitle": "Dumbbell Fly demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending and straightening the elbows like a press.",
      "Avoid lowering the dumbbells too far below chest level.",
      "Avoid bringing the dumbbells together by shrugging the shoulders forward.",
      "Avoid dropping the arms quickly instead of controlling the arc."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Hug a wide barrel",
      "Keep elbows softly bent",
      "Lower with control",
      "Squeeze chest at the top"
    ],
    "breathing": "Inhale as you lower the dumbbells out to the sides, and exhale as you bring them back together over your chest.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1277",
    "name": "Dumbbell Fly On Exercise Ball",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Sit on the exercise ball holding a dumbbell in each hand at your thighs.",
      "Walk your feet forward and roll down until your head, neck, and upper back rest on the ball, then lift your hips so your torso is level.",
      "Press the dumbbells above your chest with your palms facing each other and your elbows slightly bent.",
      "Lower your arms out to the sides in a wide arc while keeping the same small bend in your elbows.",
      "Stop when your upper arms are roughly in line with your torso and your chest feels stretched.",
      "Bring the dumbbells back together over your chest along the same arc and squeeze your chest at the top."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-fly-on-exercise-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-fly-on-exercise-ball.mp4",
    "videoTitle": "Dumbbell Fly On Exercise Ball demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "shoulders",
      "triceps"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting the hips sag below the torso.",
      "Avoid turning the movement into a press by bending the elbows too much.",
      "Avoid lowering the dumbbells far below chest level.",
      "Avoid shrugging the shoulders up toward the ears."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips up",
      "Soft bend in elbows",
      "Open wide, not too low",
      "Bring bells together smoothly"
    ],
    "breathing": "Inhale as you lower the dumbbells out to the sides, and exhale as you bring them back together over your chest.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0310",
    "name": "Dumbbell Front Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand tall with a dumbbell in each hand at your thighs, palms facing your legs.",
      "Brace your torso and keep a soft bend in your elbows.",
      "Raise both dumbbells straight in front of you until your hands reach about shoulder height.",
      "Pause briefly without shrugging your shoulders.",
      "Lower the dumbbells back to your thighs with control.",
      "Repeat from a still, upright stance."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-front-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-front-raise.mp4",
    "videoTitle": "Dumbbell Front Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "biceps",
      "trapezius"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the dumbbells up with the hips or torso..",
      "Avoid lifting the weights higher than shoulder level..",
      "Avoid shrugging the shoulders toward the ears..",
      "Avoid bending the elbows more as the weights rise.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lift to shoulder height",
      "Keep ribs down",
      "Lead with your hands",
      "Don't shrug up"
    ],
    "breathing": "Exhale as you raise the dumbbells, and inhale as you lower them back down with control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1760",
    "name": "Dumbbell Goblet Squat",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains quads through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet about shoulder-width apart and hold one dumbbell vertically at your chest with both hands.",
      "Brace your midsection and keep your elbows pointed down close to your body.",
      "Sit your hips down and back while bending your knees, and lower until your thighs are parallel to the floor or slightly lower.",
      "Keep the dumbbell tight to your chest and your feet flat as your knees track over your toes.",
      "Drive through your whole foot to stand back up until your hips and knees are fully extended.",
      "Reset your stance and repeat the next rep."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-goblet-squat.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-goblet-squat.mp4",
    "videoTitle": "Dumbbell Goblet Squat demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quads",
      "glutes",
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting the dumbbell drift away from the chest.",
      "Avoid heels lifting off the floor at the bottom.",
      "Avoid knees collapsing inward during the squat.",
      "Avoid folding the chest forward instead of staying upright."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest up",
      "Keep heels down",
      "Knees track over toes",
      "Hold the bell close"
    ],
    "breathing": "Inhale as you lower into the squat, and exhale as you stand back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1330",
    "name": "Dumbbell Hammer Grip Incline Bench Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Set an incline bench to 30-45 degrees and lie facedown with dumbbells.",
      "Hold the dumbbells with palms facing each other (neutral/hammer grip).",
      "Pull the dumbbells up toward your hips, elbows close to your body.",
      "Pause and contract your back muscles at the top.",
      "Lower the weights slowly with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-hammer-grip-incline-bench-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-hammer-grip-incline-bench-row.mp4",
    "videoTitle": "Dumbbell Hammer Grip Incline Bench Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "rhomboids",
      "trapezius",
      "posterior deltoid",
      "biceps"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting chest leave bench.",
      "Avoid over-rowing with biceps.",
      "Avoid shrugging shoulders."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest on bench",
      "Elbows tight",
      "No shrugging",
      "Full squeeze"
    ],
    "breathing": "Exhale pulling up, inhale lowering down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0314",
    "name": "Dumbbell Incline Bench Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Set an incline bench and sit back with a dumbbell in each hand resting on your thighs.",
      "Lie back on the bench and bring the dumbbells to chest level with your palms facing forward.",
      "Plant your feet on the floor and position your elbows slightly below shoulder height.",
      "Press the dumbbells up over your upper chest until your arms are straight.",
      "Lower the dumbbells under control to the sides of your upper chest.",
      "Repeat by pressing back up along the same path."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-bench-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-bench-press.mp4",
    "videoTitle": "Dumbbell Incline Bench Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "shoulders",
      "triceps"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid flaring the elbows straight out to the sides.",
      "Avoid letting the dumbbells drift toward the face.",
      "Avoid bouncing the dumbbells off the chest position.",
      "Avoid arching the lower back off the bench."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep wrists stacked",
      "Drive feet into floor",
      "Lower with control",
      "Press over upper chest"
    ],
    "breathing": "Inhale as you lower the dumbbells, and exhale as you press them up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0322",
    "name": "Dumbbell Incline Biceps Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Set the bench to a 45-60 degree incline and sit back with a dumbbell in each hand.",
      "Let your arms hang fully extended at your sides, elbows near your body.",
      "Curl the dumbbells up by flexing your elbows, keeping upper arms stationary.",
      "Pause and squeeze your biceps at the top of the movement.",
      "Lower the weights under control to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-biceps-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-biceps-curl.mp4",
    "videoTitle": "Dumbbell Incline Biceps Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "brachialis",
      "brachioradialis",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging arms for momentum.",
      "Avoid elbows drifting forward.",
      "Avoid partial range of motion."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows still",
      "Let arms fully extend",
      "Do not swing weights",
      "Squeeze at the top"
    ],
    "breathing": "Exhale as you curl up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0318",
    "name": "Dumbbell Incline Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Set an incline bench and sit back with a dumbbell in each hand.",
      "Let your arms hang straight down under your shoulders with your palms facing forward.",
      "Keep your upper arms still and curl the dumbbells toward your shoulders.",
      "Pause briefly at the top and squeeze your biceps.",
      "Lower the dumbbells slowly until your elbows are fully straight again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-curl.mp4",
    "videoTitle": "Dumbbell Incline Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the dumbbells to start the curl.",
      "Avoid letting the elbows drift forward as the weights rise.",
      "Avoid stopping short instead of fully lowering the dumbbells.",
      "Avoid bending the wrists back while curling."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows still",
      "Palms stay forward",
      "Lift with the biceps",
      "Lower under control"
    ],
    "breathing": "Inhale as you lower the dumbbells and exhale as you curl them up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0319",
    "name": "Dumbbell Incline Fly",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Set an incline bench and sit with a dumbbell in each hand on your thighs.",
      "Lie back and press the dumbbells above your upper chest with your palms facing each other.",
      "Bend your elbows slightly and keep that bend locked in.",
      "Lower the dumbbells out to your sides in a wide arc until they reach chest level or a gentle chest stretch.",
      "Squeeze your chest to bring the dumbbells back together over your upper chest along the same arc.",
      "Stop with the dumbbells nearly touching and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-fly.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-fly.mp4",
    "videoTitle": "Dumbbell Incline Fly demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending and straightening the elbows like a press.",
      "Avoid lowering the dumbbells far below chest level.",
      "Avoid letting the dumbbells drift behind the shoulders.",
      "Avoid clanging the dumbbells together at the top."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Soft elbows, fixed angle",
      "Open wide, not too low",
      "Squeeze chest at the top",
      "Keep shoulders down"
    ],
    "breathing": "Inhale as you lower the dumbbells out to the sides, and exhale as you bring them back together over your chest.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1278",
    "name": "Dumbbell Incline Fly On Exercise Ball",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Hold a dumbbell in each hand and position your upper back on the exercise ball so your torso is angled upward.",
      "Plant your feet firmly on the floor and raise the dumbbells above your upper chest with your palms facing each other.",
      "Keep a soft bend in your elbows and lower your arms out to the sides in a wide arc.",
      "Stop when your elbows are roughly level with your chest and you feel your chest stretch.",
      "Squeeze your chest and bring the dumbbells back up along the same arc until they meet above your chest."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-fly-on-exercise-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-fly-on-exercise-ball.mp4",
    "videoTitle": "Dumbbell Incline Fly On Exercise Ball demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid straightening the elbows and turning the move into a press.",
      "Avoid lowering the dumbbells too far below chest level.",
      "Avoid bouncing the hips or letting the ball roll around.",
      "Avoid bringing the dumbbells up unevenly or clanking them together."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows slightly bent",
      "Open wide under control",
      "Lift through your chest",
      "Feet planted, hips steady"
    ],
    "breathing": "Inhale as you lower the dumbbells out to the sides, and exhale as you bring them back together above your chest.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0320",
    "name": "Dumbbell Incline Hammer Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Set an incline bench and sit back with a dumbbell in each hand.",
      "Let your arms hang straight down by your sides with your palms facing each other.",
      "Keep your upper arms still and curl both dumbbells toward your shoulders.",
      "Stop when your forearms are nearly vertical and squeeze your biceps.",
      "Lower the dumbbells slowly until your elbows are fully straight again.",
      "Repeat without swinging your torso or letting your shoulders roll forward."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-hammer-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-hammer-curl.mp4",
    "videoTitle": "Dumbbell Incline Hammer Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the dumbbells up with the torso.",
      "Avoid letting the elbows drift forward during the curl.",
      "Avoid turning the palms up at the top.",
      "Avoid cutting the lowering phase short."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Palms face each other",
      "Keep elbows pinned",
      "Lift, don't swing",
      "Lower under control"
    ],
    "breathing": "Exhale as you curl the dumbbells up, and inhale as you lower them back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0321",
    "name": "Dumbbell Incline Hammer Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Set an incline bench and sit with a dumbbell in each hand on your thighs.",
      "Lie back on the bench and bring the dumbbells to chest height with your palms facing each other.",
      "Plant your feet, pull your shoulder blades back into the bench, and keep your wrists stacked over your elbows.",
      "Press the dumbbells upward until your arms are straight above your upper chest.",
      "Lower the dumbbells under control until they return to chest level with your palms still facing in.",
      "Repeat the press without bouncing the dumbbells off your chest or shoulders."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-hammer-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-hammer-press.mp4",
    "videoTitle": "Dumbbell Incline Hammer Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "shoulders",
      "triceps"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid flaring the elbows straight out to the sides.",
      "Avoid letting the dumbbells drift back over the face.",
      "Avoid banging the dumbbells together at the top.",
      "Avoid arching the lower back and lifting the hips."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive up over upper chest",
      "Keep palms facing in",
      "Pin shoulders to bench",
      "Wrists stacked over elbows"
    ],
    "breathing": "Inhale as you lower the dumbbells to chest level, and exhale as you press them up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0326",
    "name": "Dumbbell Incline Rear Lateral Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Set an incline bench to about 45 degrees and hold a dumbbell in each hand.",
      "Lie face down with your chest supported on the bench and let your arms hang straight below your shoulders.",
      "Turn your palms to face each other and keep a soft bend in your elbows.",
      "Raise both arms out and slightly back until they reach shoulder height.",
      "Squeeze your rear shoulders and upper back at the top.",
      "Lower the dumbbells with control back to the starting position."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "traps",
      "rhomboids"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the dumbbells up with momentum.",
      "Avoid shrugging the shoulders toward the ears.",
      "Avoid straightening the elbows into a wide row.",
      "Avoid lifting the arms far past shoulder height."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbows",
      "Chest stays on the pad",
      "Lift to shoulder height",
      "Control the lowering"
    ],
    "breathing": "Inhale as you lower the dumbbells, and exhale as you raise them out to the sides.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Dumbbell+Incline+Rear+Lateral+Raise+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0327",
    "name": "Dumbbell Incline Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains upper back through controlled movement."
    ],
    "instructions": [
      "Set an incline bench to a moderate angle and lie face down with your chest supported and feet planted on the floor.",
      "Hold a dumbbell in each hand with your arms hanging straight down and palms facing each other.",
      "Brace your midline and pull your shoulders down and back.",
      "Row the dumbbells up toward your lower ribs by bending your elbows and driving them back.",
      "Squeeze your upper back at the top without lifting your chest off the bench.",
      "Lower the dumbbells under control until your arms are fully extended again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-row.mp4",
    "videoTitle": "Dumbbell Incline Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper back",
      "biceps",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid yanking the dumbbells with body momentum.",
      "Avoid flaring the elbows straight out to the sides.",
      "Avoid lifting the chest off the bench at the top."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with the elbows",
      "Keep chest on the pad",
      "Squeeze shoulder blades together",
      "Lower with control"
    ],
    "breathing": "Inhale as you lower the dumbbells, and exhale as you row them up toward your ribs.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0329",
    "name": "Dumbbell Incline Shrug",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains traps through controlled movement."
    ],
    "instructions": [
      "Set an incline bench to about 45 degrees and sit with your chest supported against the pad.",
      "Hold a dumbbell in each hand and let your arms hang straight down at your sides with your palms facing in.",
      "Plant your feet firmly on the floor and keep your chest against the bench.",
      "Lift your shoulders straight up toward your ears without bending your elbows.",
      "Pause briefly at the top, then lower your shoulders back down under control.",
      "Repeat from a dead hang each rep."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-shrug.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-shrug.mp4",
    "videoTitle": "Dumbbell Incline Shrug demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "traps",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the elbows and turning the rep into a row.",
      "Avoid rolling the shoulders forward or backward at the top.",
      "Avoid lifting the chest off the bench to move the weight.",
      "Avoid using momentum and dropping quickly between reps."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Arms stay long",
      "Shrug straight up",
      "Keep chest on pad",
      "Lower with control"
    ],
    "breathing": "Inhale at the bottom, exhale as you shrug your shoulders up, then inhale as you lower back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0330",
    "name": "Dumbbell Incline Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Sit back on an incline bench holding a dumbbell in each hand.",
      "Press the dumbbells overhead with your palms facing each other.",
      "Keep your elbows pointed up and close to your head.",
      "Lower the dumbbells behind your head by bending only your elbows.",
      "Pause briefly when your forearms are below parallel to the floor.",
      "Straighten your elbows to raise the dumbbells back overhead."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-incline-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-incline-triceps-extension.mp4",
    "videoTitle": "Dumbbell Incline Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbows flare wide out to the sides..",
      "Avoid upper arms drift backward and turn it into a press..",
      "Avoid lowering only a few inches behind the head..",
      "Avoid arching the low back off the bench.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows stay tucked",
      "Upper arms stay still",
      "Lower with control",
      "Finish straight overhead"
    ],
    "breathing": "Inhale as you lower the dumbbells behind your head, and exhale as you extend your elbows to bring them overhead.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0332",
    "name": "Dumbbell Iron Cross",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand tall with a dumbbell in each hand at your sides and your feet about hip-width apart.",
      "Hold a slight bend in your elbows and turn your palms toward your sides.",
      "Raise both arms out to the sides until your hands reach shoulder height.",
      "Pause briefly with your shoulders level and your wrists in line with your elbows.",
      "Lower the dumbbells back to your sides with control.",
      "Repeat without swinging your torso or bouncing the weights."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-iron-cross.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-iron-cross.mp4",
    "videoTitle": "Dumbbell Iron Cross demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "triceps",
      "chest"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the torso to start each rep.",
      "Avoid shrugging the shoulders toward the ears.",
      "Avoid lifting the dumbbells higher than shoulder level.",
      "Avoid straightening the elbows completely and locking the arms."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with the elbows",
      "Lift to shoulder height",
      "Keep shoulders down",
      "Move with control"
    ],
    "breathing": "Inhale as you lower the dumbbells and exhale as you raise them out to the sides.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0333",
    "name": "Dumbbell Kickback",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Stand with a dumbbell in each hand and hinge forward at the hips with a flat back.",
      "Bend your elbows to about 90 degrees and pin your upper arms alongside your torso.",
      "Brace your torso and keep your elbows still.",
      "Straighten your arms by driving the dumbbells back until your elbows are fully extended.",
      "Squeeze your triceps at the back of the movement.",
      "Bend your elbows under control to return to the start position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-kickback.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-kickback.mp4",
    "videoTitle": "Dumbbell Kickback demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the dumbbells with the shoulders or torso.",
      "Avoid letting the elbows drift away from the ribs.",
      "Avoid dropping the upper arms during the set.",
      "Avoid snapping the weights down instead of lowering slowly."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows glued in",
      "Only move the forearms",
      "Squeeze at full extension",
      "Keep your back flat"
    ],
    "breathing": "Inhale as you bend the elbows to the start position, and exhale as you straighten the arms back.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0334",
    "name": "Dumbbell Lateral Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand tall with a dumbbell in each hand at your sides, palms facing in.",
      "Set your shoulders down and brace your midsection.",
      "Raise both arms out to the sides until your hands reach about shoulder height, keeping a soft bend in your elbows.",
      "Pause briefly at the top without shrugging your shoulders.",
      "Lower the dumbbells back to your sides with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-lateral-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-lateral-raise.mp4",
    "videoTitle": "Dumbbell Lateral Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "traps"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid swinging the torso to heave the dumbbells upward.",
      "Avoid lifting the hands well above shoulder height.",
      "Avoid straightening the elbows and turning it into a front swing."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbows",
      "Stop at shoulder height",
      "Keep shoulders down",
      "Soft bend in elbows"
    ],
    "breathing": "Exhale as you raise the dumbbells to the sides, and inhale as you lower them back down under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0336",
    "name": "Dumbbell Lunge",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Stand tall with a dumbbell in each hand at your sides and your feet hip-width apart.",
      "Step one foot forward far enough that both knees can bend comfortably.",
      "Lower your body until your front thigh is nearly parallel to the floor and your back knee drops toward the floor.",
      "Keep your torso upright and your front foot flat as you pause briefly at the bottom.",
      "Push through your front heel to return to standing.",
      "Repeat on the other side, alternating legs each rep."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-lunge.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-lunge.mp4",
    "videoTitle": "Dumbbell Lunge demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "quadriceps",
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid taking too short a step so the front knee shoots far past the toes..",
      "Avoid leaning the torso forward as you lower into the lunge..",
      "Avoid letting the front heel lift off the floor..",
      "Avoid pushing off the back foot instead of driving through the front leg.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest tall",
      "Front heel stays down",
      "Knees track over toes",
      "Drop straight down"
    ],
    "breathing": "Inhale as you lower into the lunge, and exhale as you push back to standing.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1729",
    "name": "Dumbbell Lying Alternate Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Lie flat on a bench holding a dumbbell in each hand, and press both arms straight up over your chest with palms facing each other.",
      "Keep one arm still above your chest as you bend the other elbow and lower that dumbbell beside your forehead.",
      "Stop when your forearm points down and your upper arm stays mostly vertical.",
      "Straighten the bent arm to bring the dumbbell back above your chest.",
      "Repeat on the other side while keeping the first arm locked out.",
      "Continue alternating sides with both shoulders and head resting on the bench."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-lying-alternate-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-lying-alternate-extension.mp4",
    "videoTitle": "Dumbbell Lying Alternate Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbows flare wide as the dumbbell lowers.",
      "Avoid upper arms drift backward instead of staying upright.",
      "Avoid the non-working arm drops or bends.",
      "Avoid turning it into a press from the chest."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows point to the ceiling",
      "Only move at the elbow",
      "Keep one arm locked out",
      "Lower beside your forehead"
    ],
    "breathing": "Inhale as you lower each dumbbell and exhale as you straighten the elbow to bring it back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0340",
    "name": "Dumbbell Lying Hammer Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Lie flat on a bench holding a dumbbell in each hand, and press the dumbbells above your chest with your palms facing each other.",
      "Plant your feet on the floor and brace your torso while keeping your wrists stacked over your elbows.",
      "Lower the dumbbells under control to either side of your chest, keeping your elbows slightly tucked from your shoulders.",
      "Pause briefly when your upper arms reach bench level or the dumbbells lightly touch your chest line.",
      "Press the dumbbells straight up until your arms are extended above your chest, keeping the palms facing each other throughout.",
      "Bring the dumbbells back together over your chest and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-lying-hammer-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-lying-hammer-press.mp4",
    "videoTitle": "Dumbbell Lying Hammer Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbows flare straight out to the sides..",
      "Avoid dumbbells drift toward the face instead of staying over the chest..",
      "Avoid wrists bend back under the dumbbells..",
      "Avoid lowering too fast and bouncing at the bottom.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep palms facing in",
      "Tuck elbows slightly",
      "Press over mid-chest",
      "Keep wrists straight"
    ],
    "breathing": "Inhale as you lower the dumbbells to your chest and exhale as you press them back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0343",
    "name": "Dumbbell Lying Leg Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Lie face down on a bench, legs straight, dumbbell held between your feet.",
      "Hold onto the bench for stability.",
      "Contract your hamstrings to curl the dumbbell upward toward your glutes.",
      "Pause at the top of the movement.",
      "Lower the dumbbell in a controlled motion to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-lying-femoral.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-lying-femoral.mp4",
    "videoTitle": "Dumbbell Lying Leg Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "gastrocnemius",
      "glutes"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid allowing hips to lift.",
      "Avoid letting dumbbell slip.",
      "Avoid using momentum."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips down",
      "Squeeze at top",
      "Control the descent",
      "Engage hamstrings"
    ],
    "breathing": "Exhale as you curl up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1328",
    "name": "Dumbbell Lying Rear Delt Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains upper back through controlled movement."
    ],
    "instructions": [
      "Lie face down on a flat bench holding a dumbbell in each hand, with your chest supported and arms hanging straight down.",
      "Set your feet firmly on the floor and turn your palms to face each other.",
      "Pull your elbows out to the sides and row the dumbbells up toward your upper chest.",
      "Squeeze your upper back at the top while keeping your chest on the bench.",
      "Lower the dumbbells back down under control until your arms are straight again.",
      "Repeat without swinging the weights or shrugging your shoulders."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-lying-rear-delt-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-lying-rear-delt-row.mp4",
    "videoTitle": "Dumbbell Lying Rear Delt Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper back",
      "shoulders",
      "biceps"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling the elbows close to the ribs like a regular row.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid lifting the chest off the bench to move the weights.",
      "Avoid swinging the dumbbells instead of lowering them with control."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with the elbows",
      "Chest stays on the bench",
      "Pull wide, not low",
      "Squeeze shoulder blades together"
    ],
    "breathing": "Inhale as you lower the dumbbells, and exhale as you row them up toward your upper chest.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0351",
    "name": "Dumbbell Lying Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Lie flat on a bench holding a dumbbell in each hand, and press the dumbbells above your chest with your palms facing each other.",
      "Pull your shoulders down into the bench and straighten your wrists so the dumbbells stay stacked over your elbows.",
      "Bend your elbows and lower the dumbbells toward the sides of your forehead while keeping your upper arms mostly still.",
      "Stop when your elbows are fully bent and the dumbbells are close to your head.",
      "Straighten your elbows to drive the dumbbells back to the start position above your chest.",
      "Repeat each rep without letting your elbows flare wide."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-lying-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-lying-triceps-extension.mp4",
    "videoTitle": "Dumbbell Lying Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbows flare out wide as the dumbbells lower..",
      "Avoid upper arms drift backward or forward during the rep..",
      "Avoid dumbbells drop too low behind the head instead of beside the forehead..",
      "Avoid wrists bend back instead of staying straight.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows tucked",
      "Upper arms stay still",
      "Bend only at elbows",
      "Stack wrists over elbows"
    ],
    "breathing": "Inhale as you lower the dumbbells toward your forehead, and exhale as you extend your elbows to raise them back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0355",
    "name": "Dumbbell One Arm Lateral Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand tall with feet about hip-width apart and hold a dumbbell at one side with a slight bend in your elbow.",
      "Brace your core and keep your shoulders level as your free arm stays relaxed by your side or on your hip.",
      "Lift the dumbbell out to the side until your hand reaches about shoulder height.",
      "Pause briefly at the top without shrugging your shoulder toward your ear.",
      "Lower the dumbbell back to your side with control.",
      "Complete all reps on one arm, then switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-one-arm-lateral-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-one-arm-lateral-raise.mp4",
    "videoTitle": "Dumbbell One Arm Lateral Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "trapezius",
      "triceps"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the working shoulder up toward the ear.",
      "Avoid swinging the torso or leaning to start the lift.",
      "Avoid raising the dumbbell higher than shoulder height.",
      "Avoid locking the elbow completely straight."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbow",
      "Stop at shoulder height",
      "Keep shoulders level",
      "Lower with control"
    ],
    "breathing": "Inhale as you lower the dumbbell, and exhale as you lift it out to the side.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1672",
    "name": "Dumbbell One Arm Zottman Preacher Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Sit at a preacher bench and plant your feet on the floor.",
      "Hold a dumbbell in one hand and place the back of your upper arm flat against the pad with your arm nearly straight.",
      "Start with your palm facing up and curl the dumbbell toward your shoulder without lifting your upper arm off the pad.",
      "Pause near the top and rotate your wrist until your palm faces down.",
      "Lower the dumbbell slowly until your arm is nearly straight while keeping your palm facing down.",
      "Rotate your wrist back to palm-up at the bottom and repeat before switching arms."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-one-arm-zottman-preacher-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-one-arm-zottman-preacher-curl.mp4",
    "videoTitle": "Dumbbell One Arm Zottman Preacher Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid upper arm lifting off the preacher pad.",
      "Avoid swinging the dumbbell instead of curling it.",
      "Avoid dropping the weight quickly on the lowering phase.",
      "Avoid rotating the wrist too early before reaching the top."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep arm glued to pad",
      "Curl, then rotate",
      "Lower slowly on the way down",
      "Keep wrist movement controlled"
    ],
    "breathing": "Exhale as you curl the dumbbell up, then inhale as you rotate and lower it back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0306",
    "name": "Dumbbell One-Arm Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Hold dumbbell in one hand, arm extended overhead.",
      "Support upper arm with free hand if needed.",
      "Lower dumbbell behind head by bending the elbow.",
      "Pause when forearm is parallel to ground.",
      "Extend arm fully to return to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-one-arm-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-one-arm-triceps-extension.mp4",
    "videoTitle": "Dumbbell One-Arm Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "anconeus",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid moving upper arm.",
      "Avoid dropping weight too far.",
      "Avoid allowing elbow to flare.",
      "Avoid rushing movement."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep upper arm vertical",
      "Only move forearm",
      "No swinging",
      "Full elbow extension"
    ],
    "breathing": "Inhale as you lower the dumbbell, exhale as you press up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0369",
    "name": "Dumbbell Over Bench Wrist Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains forearms through controlled movement."
    ],
    "instructions": [
      "Sit at a bench and place your forearms on top with your palms facing up.",
      "Hold a dumbbell in each hand and slide forward until your wrists hang just past the bench edge.",
      "Let your hands lower to gently stretch your wrists at the bottom.",
      "Curl your wrists up by lifting your knuckles toward your forearms.",
      "Squeeze your forearms briefly at the top.",
      "Lower the dumbbells back down under control until your wrists extend again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-over-bench-wrist-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-over-bench-wrist-curl.mp4",
    "videoTitle": "Dumbbell Over Bench Wrist Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "forearms",
      "biceps",
      "brachialis"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the forearms off the bench during the curl..",
      "Avoid swinging the dumbbells instead of moving only the wrists..",
      "Avoid using partial range and stopping before the wrists fully lower..",
      "Avoid bending the elbows to help raise the weight.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move only your wrists",
      "Forearms stay glued down",
      "Curl through full range",
      "Lower slowly"
    ],
    "breathing": "Inhale as you lower your wrists and exhale as you curl them up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1329",
    "name": "Dumbbell Palm Rotational Bent Over Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains upper back through controlled movement."
    ],
    "instructions": [
      "Stand with your feet hip-width apart, holding a dumbbell in each hand with your arms straight and palms facing each other.",
      "Hinge at your hips until your torso is leaned forward, soften your knees, and keep your back flat.",
      "Let the dumbbells hang below your shoulders and brace your core.",
      "Row both dumbbells toward your lower ribs by driving your elbows back.",
      "Rotate your palms as you lift until they face more backward or away from your body at the top.",
      "Pause and squeeze your upper back, then lower the dumbbells with control as you rotate your palms back to neutral."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-palm-rotational-bent-over-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-palm-rotational-bent-over-row.mp4",
    "videoTitle": "Dumbbell Palm Rotational Bent Over Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper back",
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the lower back as you hinge forward.",
      "Avoid standing up taller to swing the dumbbells.",
      "Avoid shrugging the shoulders toward the ears.",
      "Avoid letting the wrists curl instead of rotating the forearms."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep your back flat",
      "Drive elbows back",
      "Rotate through the pull",
      "Squeeze shoulder blades together"
    ],
    "breathing": "Inhale at the bottom, exhale as you row and rotate the dumbbells up, then inhale as you lower them back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1673",
    "name": "Dumbbell Preacher Curl Over Exercise Ball",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Sit tall on the exercise ball with both feet flat and spread for balance.",
      "Hold a dumbbell in one hand with your palm facing up and brace the back of your upper arm against the ball.",
      "Let the arm straighten almost fully so the dumbbell hangs below your elbow.",
      "Curl the dumbbell toward your shoulder without lifting your elbow off the ball.",
      "Squeeze your biceps at the top while keeping your wrist straight.",
      "Lower the dumbbell slowly until your arm is almost straight, then repeat and switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-preacher-curl-over-exercise-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-preacher-curl-over-exercise-ball.mp4",
    "videoTitle": "Dumbbell Preacher Curl Over Exercise Ball demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbow slides or lifts off the ball during the curl..",
      "Avoid shoulder rolls forward to help raise the dumbbell..",
      "Avoid wrist bends back or curls inward at the top..",
      "Avoid body rocks on the ball to create momentum.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbow glued down",
      "Curl only at the elbow",
      "Keep wrist straight",
      "Lower under control"
    ],
    "breathing": "Inhale as you lower the dumbbell and exhale as you curl it up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0373",
    "name": "Dumbbell Pronate-grip Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Sit tall on a bench or chair with both feet flat on the floor.",
      "Hold one dumbbell with both hands by the handle using an overhand grip and press it straight overhead.",
      "Bring your upper arms close to your ears and point your elbows forward.",
      "Lower the dumbbell behind your head by bending only your elbows.",
      "Stop when your forearms are below parallel and your upper arms stay mostly still.",
      "Straighten your elbows to raise the dumbbell back to the overhead start position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-pronate-grip-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-pronate-grip-triceps-extension.mp4",
    "videoTitle": "Dumbbell Pronate-grip Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbows flare wide out to the sides..",
      "Avoid upper arms drift backward and move during the rep..",
      "Avoid lower back arches as the weight goes overhead..",
      "Avoid the dumbbell drops too low and bumps the upper back.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows stay close in",
      "Upper arms stay still",
      "Brace your ribs down",
      "Lock out overhead"
    ],
    "breathing": "Inhale as you lower the dumbbell behind your head, and exhale as you straighten your elbows to lift it overhead.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0374",
    "name": "Dumbbell Prone Incline Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Set an incline bench to about 45 degrees and lie face down with your chest supported.",
      "Hold a dumbbell in each hand with your arms hanging straight down and palms facing forward.",
      "Keep your upper arms still and curl both dumbbells up toward your shoulders.",
      "Pause briefly at the top and squeeze your biceps.",
      "Lower the dumbbells slowly until your arms are fully extended again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-prone-incline-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-prone-incline-curl.mp4",
    "videoTitle": "Dumbbell Prone Incline Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the chest off the bench to swing the weights.",
      "Avoid letting the elbows drift forward during the curl.",
      "Avoid cutting the rep short and not fully lowering the dumbbells.",
      "Avoid bending the wrists back instead of keeping them neutral."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep chest on bench",
      "Elbows stay still",
      "Curl through full range",
      "Lower with control"
    ],
    "breathing": "Inhale as you lower the dumbbells and exhale as you curl them up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0377",
    "name": "Dumbbell Rear Delt Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand with your feet hip- to shoulder-width apart, holding a dumbbell in each hand at your sides.",
      "Hinge at your hips until your torso is leaned forward, soften your knees, and let the dumbbells hang below your shoulders with your palms facing each other.",
      "Brace your core and keep your back flat as you pull your elbows up and out to the sides.",
      "Lift until your upper arms are roughly in line with your shoulders and squeeze your upper back.",
      "Lower the dumbbells under control to the start position and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-rear-delt-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-rear-delt-row.mp4",
    "videoTitle": "Dumbbell Rear Delt Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "trapezius",
      "rhomboids"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the lower back as you hinge forward..",
      "Avoid shrugging the shoulders up toward the ears..",
      "Avoid pulling the dumbbells straight back close to the ribs..",
      "Avoid swinging the torso to start each rep.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbows.",
      "Keep your back flat.",
      "Raise arms out, not back.",
      "Squeeze shoulder blades together."
    ],
    "breathing": "Inhale as you lower the dumbbells, and exhale as you row them up and out to the sides.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1379",
    "name": "Dumbbell Seated Calf Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Sit on a bench or chair with your knees bent and place the balls of your feet on a small raised surface with your heels hanging off.",
      "Set a dumbbell across the tops of your thighs just above your knees and hold it steady with both hands.",
      "Let your heels drop down until you feel a stretch through your calves.",
      "Press through the balls of your feet and raise your heels as high as you can.",
      "Pause briefly at the top while keeping the dumbbell steady.",
      "Lower your heels back down under control and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-seated-calf-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-seated-calf-raise.mp4",
    "videoTitle": "Dumbbell Seated Calf Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "hamstrings"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing the heels at the bottom instead of lowering under control..",
      "Avoid rolling the ankles inward or outward as the heels rise..",
      "Avoid placing the dumbbell too close to the knees so it slides during the set..",
      "Avoid using a very short range of motion and not dropping the heels below the step.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive through big toe",
      "Lift heels straight up",
      "Use full ankle range",
      "Control the lowering"
    ],
    "breathing": "Inhale as you lower your heels, and exhale as you press up onto the balls of your feet.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0392",
    "name": "Dumbbell Seated Front Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Sit tall on a bench with your feet flat on the floor and a dumbbell in each hand at your sides.",
      "Hold the dumbbells with your palms facing down or slightly toward each other, and brace your midsection.",
      "Raise both arms straight forward until the dumbbells reach shoulder height.",
      "Pause briefly at the top without leaning back or shrugging your shoulders.",
      "Lower the dumbbells under control back to the starting position by your thighs.",
      "Repeat each rep with the same seated posture and arm path."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-seated-front-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-seated-front-raise.mp4",
    "videoTitle": "Dumbbell Seated Front Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "trapezius",
      "biceps"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning the torso back to swing the dumbbells up.",
      "Avoid raising the dumbbells above shoulder height.",
      "Avoid shrugging the shoulders toward the ears.",
      "Avoid dropping the weights quickly on the way down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lift to shoulder height",
      "Keep torso still",
      "Soft bend in elbows",
      "Shoulders down and back"
    ],
    "breathing": "Exhale as you raise the dumbbells, and inhale as you lower them back down under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0397",
    "name": "Dumbbell Seated Neutral Wrist Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Sit on a bench with your feet flat and hold a dumbbell in each hand with your palms facing each other.",
      "Rest your forearms on your thighs near your knees and let your wrists hang just past your knees.",
      "Start with your wrists straight and your hands hanging down under control.",
      "Curl the dumbbells upward by bending only at your wrists while keeping your forearms pressed into your thighs.",
      "Squeeze briefly at the top without turning your palms up or down.",
      "Lower the dumbbells slowly back to the start until your wrists are fully extended."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-seated-neutral-wrist-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-seated-neutral-wrist-curl.mp4",
    "videoTitle": "Dumbbell Seated Neutral Wrist Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the forearms off the thighs to swing the dumbbells up.",
      "Avoid turning the palms up or down during the curl.",
      "Avoid bouncing the dumbbells at the bottom.",
      "Avoid using the shoulders or elbows to help the movement."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move only your wrists",
      "Keep palms facing in",
      "Forearms stay glued down",
      "Control the lowering"
    ],
    "breathing": "Exhale as you curl your wrists up, and inhale as you lower the dumbbells back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0402",
    "name": "Dumbbell Seated Preacher Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Sit on the preacher bench and plant your feet flat on the floor.",
      "Hold a dumbbell with your palm facing up and place the back of your upper arm firmly against the pad.",
      "Start with your arm nearly straight and let the dumbbell hang just above the bottom of the pad.",
      "Curl the dumbbell upward by bending your elbow while keeping your upper arm pressed into the pad.",
      "Lift until the dumbbell nears your shoulder and briefly squeeze your biceps.",
      "Lower the dumbbell slowly until your arm is nearly straight again, then repeat before switching sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-seated-preacher-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-seated-preacher-curl.mp4",
    "videoTitle": "Dumbbell Seated Preacher Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid upper arm lifting off the pad during the curl.",
      "Avoid swinging the dumbbell instead of moving smoothly.",
      "Avoid stopping short and not lowering near full extension.",
      "Avoid bending the wrist back as the dumbbell rises."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep upper arm glued down",
      "Curl only at the elbow",
      "Lower with control",
      "Squeeze at the top"
    ],
    "breathing": "Exhale as you curl the dumbbell up, and inhale as you lower it back down under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-2188",
    "name": "Dumbbell Seated Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Sit tall on a bench with both feet flat on the floor.",
      "Hold one dumbbell by the top end with both hands and press it straight overhead.",
      "Keep your upper arms close to your head and brace your torso.",
      "Bend your elbows to lower the dumbbell behind your head under control.",
      "Stop when your forearms are below parallel and your elbows stay pointed up.",
      "Straighten your elbows to raise the dumbbell back to the overhead start position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-seated-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-seated-triceps-extension.mp4",
    "videoTitle": "Dumbbell Seated Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbows flare wide out to the sides..",
      "Avoid lower back arches as the weight goes overhead..",
      "Avoid upper arms drift backward and forward during the rep..",
      "Avoid the dumbbell drops too low with no control behind the head.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Elbows point up",
      "Keep biceps by ears",
      "Move only at elbows",
      "Brace your ribs down"
    ],
    "breathing": "Inhale as you lower the dumbbell behind your head, and exhale as you extend your elbows to raise it overhead.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0406",
    "name": "Dumbbell Shrug",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains traps through controlled movement."
    ],
    "instructions": [
      "Stand tall with a dumbbell in each hand at your sides and your feet about hip-width apart.",
      "Let your arms hang straight with your palms facing your body.",
      "Lift your shoulders straight up toward your ears without bending your elbows.",
      "Pause briefly at the top while keeping your torso still.",
      "Lower your shoulders back down under control to the start position and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-shrug.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-shrug.mp4",
    "videoTitle": "Dumbbell Shrug demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "traps",
      "shoulders"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rolling the shoulders in circles instead of lifting straight up and down..",
      "Avoid bending the elbows and turning the move into an upright row..",
      "Avoid leaning the torso back or forward to swing the dumbbells..",
      "Avoid jutting the head forward as the shoulders rise.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Shoulders straight up",
      "Arms stay long",
      "Neck relaxed",
      "Control the lowering"
    ],
    "breathing": "Exhale as you shrug your shoulders up, and inhale as you lower them back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0407",
    "name": "Dumbbell Side Bend",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet about hip-width apart and hold a dumbbell in one hand at your side.",
      "Place your other hand on your hip or behind your head and brace your stomach.",
      "Keep your chest up and slowly bend your torso sideways away from the dumbbell.",
      "Lower the dumbbell down the side of your leg as far as you can without twisting or leaning forward.",
      "Squeeze your obliques and return to standing tall.",
      "Complete all reps on one side, then switch hands and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-side-bend.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-side-bend.mp4",
    "videoTitle": "Dumbbell Side Bend demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "obliques"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid twisting the torso as you bend.",
      "Avoid leaning forward instead of sideways.",
      "Avoid shrugging the weighted shoulder up.",
      "Avoid using momentum to swing back up."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Bend only to the side",
      "Keep chest tall",
      "Brace your core",
      "Move slowly and controlled"
    ],
    "breathing": "Inhale as you bend sideways, then exhale as you return to standing.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0409",
    "name": "Dumbbell Single Leg Calf Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Stand on the edge of a step with one foot, placing the ball of your foot on the step and letting your heel hang off.",
      "Hold a dumbbell in one hand and lightly brace your other hand on a wall or rail.",
      "Lift your nonworking foot off the step and straighten your standing leg.",
      "Press through the ball of your foot to raise your heel as high as you can.",
      "Pause briefly at the top while keeping your ankle stacked over your toes.",
      "Lower your heel slowly below the step until you feel a stretch in your calf.",
      "Complete all reps on one side, then switch legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-single-leg-calf-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-single-leg-calf-raise.mp4",
    "videoTitle": "Dumbbell Single Leg Calf Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "ankles"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing out of the bottom instead of lowering under control.",
      "Avoid rolling the ankle inward or outward during the raise.",
      "Avoid bending the standing knee to help drive up.",
      "Avoid using the support hand to pull the body upward."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Push through your big toe",
      "Rise straight up",
      "Lower with control",
      "Keep hips level"
    ],
    "breathing": "Inhale as you lower your heel, and exhale as you press up onto your toes.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0411",
    "name": "Dumbbell Single Leg Squat",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Advanced",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Stand tall holding a dumbbell in each hand at your sides.",
      "Shift your weight onto one foot and lift the other leg straight in front of you.",
      "Brace your torso and bend your standing knee and hip to lower under control.",
      "Keep the lifted leg off the floor and lower as far as you can while staying balanced.",
      "Drive through the standing foot to rise back to the starting position.",
      "Complete all reps on one leg, then switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-single-leg-squat.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-single-leg-squat.mp4",
    "videoTitle": "Dumbbell Single Leg Squat demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "quadriceps",
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting the lifted foot touch the floor between reps.",
      "Avoid rounding the back at the bottom.",
      "Avoid standing knee collapsing inward.",
      "Avoid dropping too fast and losing balance."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest up",
      "Sit back",
      "Keep knee tracking forward",
      "Control the descent"
    ],
    "breathing": "Inhale as you lower down, and exhale as you drive back up to standing.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0413",
    "name": "Dumbbell Squat",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Stand tall with a dumbbell in each hand at your sides and place your feet about shoulder-width apart.",
      "Brace your core, keep your chest up, and let your arms hang straight.",
      "Bend your hips and knees together to sit down and slightly back.",
      "Lower until your thighs are at least parallel to the floor or as low as you can while keeping your heels down.",
      "Drive through your midfoot and heels to stand back up.",
      "Finish tall with your hips and knees fully straight before the next rep."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-squat.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-squat.mp4",
    "videoTitle": "Dumbbell Squat demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "quadriceps",
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting the knees cave inward on the way down or up..",
      "Avoid rising onto the toes and lifting the heels off the floor..",
      "Avoid rounding the upper or lower back at the bottom..",
      "Avoid dropping the chest forward so the dumbbells swing ahead of the legs.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest up",
      "Knees track over toes",
      "Keep heels down",
      "Stand tall at top"
    ],
    "breathing": "Inhale as you lower into the squat, then exhale as you stand back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0417",
    "name": "Dumbbell Standing Calf Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Stand upright with a dumbbell in each hand and place your feet about hip-width apart.",
      "Let your arms hang by your sides and keep your knees softly bent.",
      "Press through the balls of your feet and lift your heels as high as you can.",
      "Pause briefly at the top while staying tall through your torso.",
      "Lower your heels back to the floor with control and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-standing-calf-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-standing-calf-raise.mp4",
    "videoTitle": "Dumbbell Standing Calf Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "ankles"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing at the bottom instead of lowering under control.",
      "Avoid rolling the ankles outward or inward.",
      "Avoid bending the knees to turn it into a squat.",
      "Avoid leaning the torso forward as the heels lift."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Rise straight up",
      "Press through big toe",
      "Control the lowering",
      "Keep torso tall"
    ],
    "breathing": "Inhale as you lower your heels, and exhale as you press up onto your toes.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0432",
    "name": "Dumbbell Stiff Leg Deadlift",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet hip-width apart, holding a dumbbell in each hand in front of your thighs.",
      "Soften your knees slightly and brace your midsection.",
      "Push your hips straight back and slide the dumbbells down the front of your legs.",
      "Lower until the dumbbells reach mid-shin or you feel a strong hamstring stretch while keeping your back flat.",
      "Drive your feet into the floor and extend your hips to stand back up.",
      "Finish tall with the dumbbells at your thighs and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-stiff-leg-deadlift.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-stiff-leg-deadlift.mp4",
    "videoTitle": "Dumbbell Stiff Leg Deadlift demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "lower back"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the knees too much and turning it into a squat.",
      "Avoid letting the dumbbells drift away from the legs.",
      "Avoid rounding the lower back on the way down.",
      "Avoid looking up and cranking the neck."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Hips back, not down",
      "Keep dumbbells close",
      "Back flat the whole time",
      "Feel the hamstring stretch"
    ],
    "breathing": "Inhale as you hinge and lower the dumbbells, then exhale as you drive your hips forward to stand tall.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-new-dumbbell-sumo-squat",
    "name": "Dumbbell Sumo Squat",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Stand with feet wide apart, toes angled outward.",
      "Grip the dumbbell vertically between your legs.",
      "Keep chest up and core braced.",
      "Squat down, pushing knees outward.",
      "Drive through heels to stand up."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-bar-grip-sumo-squat.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-bar-grip-sumo-squat.mp4",
    "videoTitle": "Dumbbell Sumo Squat demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "quadriceps",
      "adductors",
      "hamstrings"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting knees cave in.",
      "Avoid rounding the back.",
      "Avoid shallow squats."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Knees out",
      "Keep chest tall",
      "Sit hips back",
      "Drive through heels"
    ],
    "breathing": "Inhale as you lower down, exhale as you stand up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0437",
    "name": "Dumbbell Upright Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand tall with a dumbbell in each hand in front of your thighs, palms facing your body.",
      "Brace your midsection and keep your chest lifted.",
      "Pull the dumbbells straight up along the front of your body by driving your elbows up and out.",
      "Raise until the dumbbells reach about upper-chest height and your elbows stay higher than your hands.",
      "Pause briefly, then lower the dumbbells back to your thighs with control."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "traps",
      "biceps"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling the dumbbells all the way to the chin.",
      "Avoid letting the wrists bend sharply at the top.",
      "Avoid swinging the torso to start the lift.",
      "Avoid hands rising higher than the elbows."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbows",
      "Keep dumbbells close",
      "Shoulders down and back",
      "Lift to upper chest"
    ],
    "breathing": "Exhale as you pull the dumbbells up, and inhale as you lower them back down.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Dumbbell+Upright+Row+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1167",
    "name": "Dynamic Chest Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Stand with your feet shoulder-width apart.",
      "Extend both arms out to your sides at shoulder height.",
      "Swing your arms forward, crossing them in front of your chest.",
      "Open your arms wide, stretching your chest as you do.",
      "Repeat the swinging motion for the desired number of repetitions."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-dynamic-chest-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-dynamic-chest-stretch.mp4",
    "videoTitle": "Dynamic Chest Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "anterior deltoids",
      "biceps"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging arms too forcefully.",
      "Avoid allowing shoulders to shrug.",
      "Avoid rotating the torso excessively."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep movements controlled",
      "Maintain upright posture",
      "Engage core",
      "Avoid twisting torso"
    ],
    "breathing": "Breathe naturally throughout the movement.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-2141",
    "name": "Elliptical Trainer",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains cardiovascular system through controlled movement."
    ],
    "instructions": [
      "Step onto the pedals and hold the handles.",
      "Select desired resistance and incline.",
      "Begin moving feet in a smooth, elliptical pattern.",
      "Push and pull the handles with your arms in sync with your strides.",
      "Maintain a steady cadence and upright posture."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/elliptical.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/elliptical.mp4",
    "videoTitle": "Elliptical Trainer demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "cardiovascular system",
      "quadriceps",
      "hamstrings",
      "gluteus maximus",
      "calves",
      "pectoralis major",
      "deltoids"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning too far forward or backward.",
      "Avoid relying only on legs or arms.",
      "Avoid choppy, fast movements."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep chest up",
      "Balance weight evenly",
      "Smooth, controlled motion",
      "Engage core lightly"
    ],
    "breathing": "Maintain rhythmic, deep breathing throughout the workout.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1338",
    "name": "Exercise Ball Sit-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abdominals through controlled movement."
    ],
    "instructions": [
      "Sit on the exercise ball with feet flat on the floor.",
      "Walk feet forward, rolling until the ball supports your lower back.",
      "Cross arms over your chest or position hands behind your head.",
      "Engage your core and sit up, lifting your upper body.",
      "Lower back down under control to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/sit-up-on-exercise-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/sit-up-on-exercise-ball.mp4",
    "videoTitle": "Exercise Ball Sit-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abdominals",
      "hip flexors",
      "obliques"
    ],
    "equipment": [
      "Stability Ball"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid feet lifting off the ground.",
      "Avoid ball not positioned under lower back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep feet planted",
      "Avoid pulling neck",
      "Engage abs throughout",
      "Do not arch lower back"
    ],
    "breathing": "Exhale as you lift, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1339",
    "name": "Exercise Ball Spinal Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains erector spinae through controlled movement."
    ],
    "instructions": [
      "Sit on the exercise ball with feet hip-width apart.",
      "Slowly walk your feet forward, rolling until your back is draped over the ball.",
      "Let your arms extend overhead or rest beside you for support.",
      "Relax into the stretch, allowing your spine to gently extend.",
      "Hold for the desired duration, then carefully return to a seated position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-spinal-stretch-on-exercise-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-spinal-stretch-on-exercise-ball.mp4",
    "videoTitle": "Exercise Ball Spinal Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "erector spinae",
      "rectus abdominis",
      "hip flexors"
    ],
    "equipment": [
      "Stability Ball"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching excessively.",
      "Avoid letting hips sag too low.",
      "Avoid losing balance on the ball."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move slowly and controlled",
      "Keep feet planted",
      "Relax neck and shoulders",
      "Breathe deeply"
    ],
    "breathing": "Breathe deeply and steadily throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-2407",
    "name": "EZ Bar Biceps Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Grip the EZ bar at angled sections, palms facing up.",
      "Stand tall with arms fully extended and elbows anchored.",
      "Curl the bar upward, contracting the biceps.",
      "Pause and squeeze at the top.",
      "Lower the bar down slowly."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/ez-barbell-biceps-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/ez-barbell-biceps-curl.mp4",
    "videoTitle": "EZ Bar Biceps Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "brachialis",
      "brachioradialis",
      "forearms"
    ],
    "equipment": [
      "Ez Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid letting elbows move forward.",
      "Avoid partial reps."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows stationary",
      "Use full range of motion",
      "Don't swing the bar",
      "Control tempo"
    ],
    "breathing": "Exhale as you lift, inhale lowering the bar.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0061",
    "name": "EZ Bar Lying Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Lie on bench, grip EZ bar with medium width.",
      "Extend arms fully above chest.",
      "Bend elbows, lowering bar toward forehead.",
      "Keep upper arms stationary.",
      "Extend to starting position, repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/ez-barbell-lying-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/ez-barbell-lying-triceps-extension.mp4",
    "videoTitle": "EZ Bar Lying Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "anconeus",
      "forearms"
    ],
    "equipment": [
      "Ez Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid flaring elbows.",
      "Avoid moving upper arms.",
      "Avoid lowering bar too far past head."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lock upper arms",
      "Lower with control",
      "Don't move elbows",
      "Full triceps extension"
    ],
    "breathing": "Inhale lowering bar, exhale extending arms.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0445",
    "name": "EZ Barbell Anti Gravity Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet about hip- to shoulder-width apart and hold the EZ bar at shoulder height with an overhand grip.",
      "Brace your core and keep your wrists stacked over your elbows.",
      "Press the bar straight overhead until your arms are fully extended above your shoulders.",
      "Move your head slightly back as the bar passes your face, then bring your head through under the bar at the top.",
      "Lower the bar under control back to shoulder height.",
      "Repeat each rep from a stable standing position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/ez-barbell-anti-gravity-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/ez-barbell-anti-gravity-press.mp4",
    "videoTitle": "EZ Barbell Anti Gravity Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "triceps",
      "chest"
    ],
    "equipment": [
      "Ez Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning back hard and turning it into an incline press.",
      "Avoid pressing the bar out in front instead of overhead.",
      "Avoid flaring the elbows too far out from the start.",
      "Avoid lowering the bar too fast and bouncing at the shoulders."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Press straight overhead",
      "Ribs down, core tight",
      "Wrists stacked over elbows",
      "Head through at top"
    ],
    "breathing": "Inhale and brace at shoulder height, exhale as you press overhead, and inhale again as you lower the bar back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-stretching-feet-and-ankles-rotation-stretch",
    "name": "Feet and Ankles Rotation Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Sit or stand and lift one foot off the ground.",
      "Point your toes and slowly rotate your ankle in circles.",
      "Make several circles clockwise, then reverse to counterclockwise.",
      "Repeat for the other ankle.",
      "Maintain steady breathing and controlled motion."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-feet-and-ankles-rotation-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-feet-and-ankles-rotation-stretch.mp4",
    "videoTitle": "Feet and Ankles Rotation Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "soleus",
      "tibialis anterior",
      "peroneals"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rushed movements.",
      "Avoid small circles.",
      "Avoid not changing direction."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move slowly",
      "Full range of motion",
      "Relax foot",
      "Rotate both directions"
    ],
    "breathing": "Breathe normally throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-feet-and-ankles-stretch",
    "name": "Feet and Ankles Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Sit or stand with legs extended or positioned comfortably.",
      "Point your toes downward to stretch the top of your feet and fronts of your ankles.",
      "Flex your toes upward toward your shins to stretch the calves and back of the ankles.",
      "Hold each position for 15-30 seconds.",
      "Repeat the sequence for several reps."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-feet-and-ankles-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-feet-and-ankles-stretch.mp4",
    "videoTitle": "Feet and Ankles Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "tibialis anterior",
      "peroneals"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing during the stretch.",
      "Avoid overstretching or forcing range of motion.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move slowly through each phase",
      "Hold gentle tension, do not force",
      "Keep knees extended but soft",
      "Breathe evenly"
    ],
    "breathing": "Breathe normally throughout, or exhale as you relax into each stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0620",
    "name": "Flat Bench Cable Fly",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Set a flat bench between two cable pulleys and attach handles.",
      "Lie back and grip each handle with arms extended.",
      "With elbows slightly bent, bring handles together above your chest.",
      "Squeeze your chest at the top.",
      "Slowly return to the starting position with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-lying-fly-flat-bench-cable-fly.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-lying-fly-flat-bench-cable-fly.mp4",
    "videoTitle": "Flat Bench Cable Fly demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "anterior deltoids",
      "biceps"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid locking elbows.",
      "Avoid letting the cables slam back.",
      "Avoid using too much weight."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Maintain slight elbow bend",
      "Keep arms wide",
      "Control both directions",
      "Avoid overstretching"
    ],
    "breathing": "Exhale as you bring hands together, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-stretching-flexion-leg-sit-up",
    "name": "Flexion Leg Sit-Up Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abdominals through controlled movement."
    ],
    "instructions": [
      "Lie on your back with knees bent and feet flat on the floor.",
      "Cross arms over chest or reach toward knees.",
      "Contract abdominal muscles to sit up, curling your spine.",
      "Reach for your knees at the top to enhance the stretch.",
      "Lower back to starting position with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-flexion-leg-sit-up.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-flexion-leg-sit-up.mp4",
    "videoTitle": "Flexion Leg Sit-Up Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abdominals",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid jerking the movement.",
      "Avoid using momentum instead of muscle.",
      "Avoid straining the neck."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Curl up slowly",
      "Avoid pulling on neck",
      "Engage core throughout",
      "Keep feet flat"
    ],
    "breathing": "Exhale as you sit up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0274",
    "name": "Floor Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie on your back with knees bent and feet hip-width apart.",
      "Place hands lightly behind head or cross over chest.",
      "Engage core and lift shoulders off the floor.",
      "Pause briefly at the top of the movement.",
      "Slowly return to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/crunch-floor-female.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/crunch-floor-female.mp4",
    "videoTitle": "Floor Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "obliques"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling on neck.",
      "Avoid not engaging core.",
      "Avoid using momentum.",
      "Avoid not breathing properly."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep chin off chest",
      "Lower back pressed to floor",
      "Controlled movement",
      "Exhale on crunch"
    ],
    "breathing": "Exhale as you crunch up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-front-toe-touch",
    "name": "Front Toe Touch Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Stand (or sit) with legs straight.",
      "Bend slowly forward from the hips, keeping a flat back.",
      "Reach towards or touch your toes with your hands.",
      "Keep knees straight but not locked.",
      "Hold stretch, then return to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-front-toe-touch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-front-toe-touch.mp4",
    "videoTitle": "Front Toe Touch Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "lower back",
      "calves"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the back excessively.",
      "Avoid bouncing or forcing the stretch.",
      "Avoid locking the knees."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Hinge at hips",
      "Keep head in line with spine",
      "Reach gently, don’t bounce",
      "Keep legs straight"
    ],
    "breathing": "Exhale as you bend forward, inhale as you return upright.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1764",
    "name": "Hanging Leg Hip Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Hang from the bar with both hands and let your body settle into a dead hang.",
      "Pull your ribs down and brace your midsection to stop excess swinging.",
      "Bend your knees and lift them toward your chest by curling your hips upward.",
      "Raise until your thighs are at least parallel to the floor or your knees reach hip height.",
      "Pause briefly at the top while keeping your torso steady.",
      "Lower your legs with control until you return to a full hang."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/hanging-leg-hip-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/hanging-leg-hip-raise.mp4",
    "videoTitle": "Hanging Leg Hip Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "hip flexors",
      "lower back"
    ],
    "equipment": [
      "Pull-Up Bar"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the body to start each rep.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid dropping the legs quickly on the way down.",
      "Avoid only lifting the knees halfway with no hip curl."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Curl pelvis up",
      "Control the swing",
      "Ribs down",
      "Lift knees, not shoulders"
    ],
    "breathing": "Exhale as you raise your knees and curl your hips up; inhale as you lower back to the hang.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0474",
    "name": "Hanging Straight Leg Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains abdominals through controlled movement."
    ],
    "instructions": [
      "Hang from a pull-up bar with arms fully extended.",
      "Keep legs together and straight.",
      "Engage core and lift legs up to parallel or higher.",
      "Pause briefly at the top.",
      "Lower legs under control to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/hanging-straight-leg-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/hanging-straight-leg-raise.mp4",
    "videoTitle": "Hanging Straight Leg Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abdominals",
      "hip flexors",
      "obliques",
      "forearms"
    ],
    "equipment": [
      "Pull-Up Bar"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the body.",
      "Avoid using momentum.",
      "Avoid bending knees or arching back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Avoid swinging",
      "Lift with core, not momentum",
      "Keep legs straight",
      "Control leg descent"
    ],
    "breathing": "Exhale as you lift legs, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0257",
    "name": "Hip Circles Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hip flexors through controlled movement."
    ],
    "instructions": [
      "Stand tall with feet shoulder-width apart, hands on hips.",
      "Lift one knee up in front of you.",
      "Move your knee and thigh in a circular motion outward.",
      "Reverse and perform circles inward after the set.",
      "Switch legs and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-hip-circles-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-hip-circles-stretch.mp4",
    "videoTitle": "Hip Circles Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hip flexors",
      "tensor fasciae latae",
      "gluteus maximus",
      "adductors",
      "piriformis"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rushing the circles.",
      "Avoid swinging the whole body.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move leg from the hip",
      "Keep upper body stable",
      "Smooth, controlled circles",
      "Breathe steadily"
    ],
    "breathing": "Inhale and exhale naturally during the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-hip-extension-stretch",
    "name": "Hip Extension Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hip flexors through controlled movement."
    ],
    "instructions": [
      "Lie face down with legs extended.",
      "Place hands beneath shoulders, elbows bent.",
      "Press palms into floor, lifting chest and gently extending hips.",
      "Hold the stretch at a comfortable tension.",
      "Slowly lower back down."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-hip-extension-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-hip-extension-stretch.mp4",
    "videoTitle": "Hip Extension Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hip flexors",
      "rectus femoris",
      "lower back"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid overarching the lower back.",
      "Avoid forcing the stretch.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Avoid excessive back arch",
      "Keep hips on floor",
      "Press through palms",
      "Stretch gradually"
    ],
    "breathing": "Inhale while preparing, exhale as you press up into stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1564",
    "name": "Hip Flexor and Quadriceps Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains quadriceps through controlled movement."
    ],
    "instructions": [
      "Begin in a half-kneeling position, one knee down, one foot forward.",
      "Keep torso upright with hands on hips or front knee.",
      "Push hips forward slightly to increase the stretch.",
      "Feel the stretch in the hip flexor and thigh of the back leg.",
      "Hold for desired time, then switch legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-hip-flexor-and-quad-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-hip-flexor-and-quad-stretch.mp4",
    "videoTitle": "Hip Flexor and Quadriceps Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quadriceps",
      "hip flexors",
      "iliopsoas",
      "glutes"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning forward.",
      "Avoid arching lower back.",
      "Avoid letting front knee go past toes."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep core engaged",
      "Torso upright",
      "Push hips forward gently",
      "Don't arch lower back"
    ],
    "breathing": "Breathe deeply and steadily throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0325",
    "name": "Incline Leg Hip Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains abdominals through controlled movement."
    ],
    "instructions": [
      "Lie face up on an incline bench and grip the handles behind your head.",
      "Extend your legs straight and keep them together.",
      "Raise your legs towards your chest, lifting your hips off the bench.",
      "Pause at the top, focusing on contracting your abs.",
      "Lower your legs under control to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/incline-leg-hip-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/incline-leg-hip-raise.mp4",
    "videoTitle": "Incline Leg Hip Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abdominals",
      "hip flexors",
      "obliques"
    ],
    "equipment": [
      "Incline Bench"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging legs.",
      "Avoid arching lower back excessively.",
      "Avoid not performing full hip lift."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep legs straight",
      "Lift hips at top",
      "Control lowering",
      "Don't use momentum"
    ],
    "breathing": "Exhale as you lift hips, inhale as you lower legs.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0493",
    "name": "Incline Push-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Place hands shoulder-width apart on elevated surface.",
      "Extend legs back with feet together, forming a straight line.",
      "Lower chest toward the surface, elbows at 45 degrees.",
      "Pause when chest is just above the surface.",
      "Push back up to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/incline-push-ups.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/incline-push-ups.mp4",
    "videoTitle": "Incline Push-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "anterior deltoids",
      "triceps"
    ],
    "equipment": [
      "Stable Elevated Surface"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid sagging hips.",
      "Avoid flaring elbows out.",
      "Avoid incomplete range of motion."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Maintain straight line body",
      "Core engaged",
      "Lower under control",
      "Exhale as you push up"
    ],
    "breathing": "Inhale as you lower, exhale as you push up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0499",
    "name": "Inverted Row Between Chairs",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Set up a sturdy bar between two heavy chairs.",
      "Lie underneath with your chest directly below the bar.",
      "Grip the bar with an overhand, shoulder-width grip.",
      "Brace your body, keeping a straight line from head to heels.",
      "Pull your chest to the bar, pause, then lower yourself slowly."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/inverted-row-between-chairs.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/inverted-row-between-chairs.mp4",
    "videoTitle": "Inverted Row Between Chairs demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps brachii",
      "rhomboids",
      "trapezius",
      "posterior deltoids"
    ],
    "equipment": [
      "Stable Chairs"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid allowing hips to drop.",
      "Avoid flared elbows.",
      "Avoid not lowering all the way.",
      "Avoid not squeezing shoulder blades."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep your body straight",
      "Squeeze shoulder blades",
      "Don't let hips sag",
      "Pull to chest, not neck"
    ],
    "breathing": "Exhale as you pull up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0498",
    "name": "Inverted Row With Straps",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains upper back through controlled movement."
    ],
    "instructions": [
      "Set the straps to about chest height and stand facing the anchor point.",
      "Grab the handles with an overhand grip and walk your feet forward until your body leans back in a straight line.",
      "Brace your core and keep your heels planted with your arms fully extended.",
      "Pull your chest toward the handles by driving your elbows back and squeezing your shoulder blades together.",
      "Pause briefly when your hands reach your ribs or chest.",
      "Lower yourself with control until your arms are straight again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/inverted-row-with-straps.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/inverted-row-with-straps.mp4",
    "videoTitle": "Inverted Row With Straps demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper back",
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Suspension Straps"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid hips sag or pike instead of staying straight.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid pulling with bent wrists and loose handles.",
      "Avoid letting the body drop quickly on the way down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep body in one line",
      "Drive elbows back",
      "Squeeze shoulder blades",
      "Keep shoulders down"
    ],
    "breathing": "Inhale as you lower yourself away from the handles, and exhale as you pull your chest toward them.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1419",
    "name": "Iron Cross Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Lie on your back with arms extended out to the sides.",
      "Lift one leg straight up towards the ceiling.",
      "Sweep the raised leg across your body to the opposite side.",
      "Allow your foot to touch or lower towards the floor.",
      "Hold the stretch, then switch legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-iron-cross-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-iron-cross-stretch.mp4",
    "videoTitle": "Iron Cross Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "erector spinae",
      "gluteus medius",
      "gluteus maximus",
      "pectoralis major"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting shoulders off the floor.",
      "Avoid twisting too quickly.",
      "Avoid holding breath.",
      "Avoid allowing hips to pop up."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Shoulders stay flat",
      "Sweep leg slowly",
      "Breathe deeply into stretch",
      "Relax into the twist"
    ],
    "breathing": "Exhale as you move into the twist, inhale as you return to center.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-jackknife-pilates",
    "name": "Jackknife",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie on your back with arms at your sides and legs extended.",
      "Engage your core and lift legs towards the ceiling.",
      "Continue lifting hips off the mat, reaching feet upward.",
      "Pause at the top with hips elevated.",
      "Slowly roll back down vertebra by vertebra."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/jackknife-pilates.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/jackknife-pilates.mp4",
    "videoTitle": "Jackknife demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "lower back",
      "glutes"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting legs fall too quickly.",
      "Avoid arching the back excessively.",
      "Avoid pushing with arms."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep legs straight",
      "Lift with core",
      "Control the descent",
      "Avoid swinging"
    ],
    "breathing": "Exhale while lifting up, inhale while lowering down.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0981",
    "name": "Jackknife Floor",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie flat with arms extended overhead and legs straight.",
      "Engage your core, lift arms and legs toward each other.",
      "Reach hands toward feet, forming a 'V' at the top.",
      "Pause briefly, squeezing at the top.",
      "Lower back down slowly to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/jack-knife-floor.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/jack-knife-floor.mp4",
    "videoTitle": "Jackknife Floor demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "obliques"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending knees or elbows too much.",
      "Avoid heaving with momentum.",
      "Avoid letting lower back arch."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep legs straight",
      "Lift arms and legs together",
      "Do not swing",
      "Control the descent"
    ],
    "breathing": "Exhale as you lift, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-jack-split-crunches",
    "name": "Jackknife Split Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie on your back with arms extended overhead and legs straight.",
      "Engage your core and simultaneously lift your torso and legs off the ground.",
      "As you rise, spread your legs into a split while reaching your hands toward your feet.",
      "Pause at the top, squeezing your abs.",
      "Lower your legs and torso back to the ground with control, bringing feet together."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/jack-split-crunches.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/jack-split-crunches.mp4",
    "videoTitle": "Jackknife Split Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "obliques",
      "adductors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the legs.",
      "Avoid using momentum.",
      "Avoid arching the lower back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep core tight",
      "Don't arch lower back",
      "Lead with chest",
      "Controlled split"
    ],
    "breathing": "Exhale when crunching up, inhale when lowering down.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-2612",
    "name": "Jump Rope",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains cardiovascular system through controlled movement."
    ],
    "instructions": [
      "Hold a handle in each hand with the rope behind your heels.",
      "Stand tall with feet close together and elbows tucked by your sides.",
      "Turn the rope with your wrists and swing it up overhead.",
      "Hop just high enough to clear the rope as it passes under your feet.",
      "Land softly on the balls of your feet with knees slightly bent.",
      "Keep the rope moving in a smooth rhythm and repeat each jump."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/jump-rope.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/jump-rope.mp4",
    "videoTitle": "Jump Rope demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "cardiovascular system",
      "calves",
      "quadriceps",
      "hamstrings",
      "glutes"
    ],
    "equipment": [
      "Rope"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the arms in big circles instead of using the wrists.",
      "Avoid jumping too high off the floor on each rep.",
      "Avoid landing flat-footed or with stiff knees.",
      "Avoid letting the hands drift wide away from the hips."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Turn with the wrists",
      "Stay light on your feet",
      "Jump only as needed",
      "Keep elbows close"
    ],
    "breathing": "Breathe steadily and naturally, exhaling softly every few jumps while keeping a relaxed rhythm.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-jump-step-up",
    "name": "Jump Step-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains quadriceps through controlled movement."
    ],
    "instructions": [
      "Stand facing a sturdy box or platform.",
      "Place one foot firmly on top of the box.",
      "Drive through the heel and explode upward, lifting your other knee high.",
      "Land softly on the box with both feet.",
      "Step or jump down with control and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/jump-step-up.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/jump-step-up.mp4",
    "videoTitle": "Jump Step-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quadriceps",
      "gluteus maximus",
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Stable Step"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting the knee cave inward.",
      "Avoid landing hard or flat-footed.",
      "Avoid not using full range of motion."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive explosively through the lead leg",
      "Land softly",
      "Keep chest lifted",
      "Use arms for balance"
    ],
    "breathing": "Exhale during the jump, inhale as you land and reset.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-new-low-impact-jumping-jack",
    "name": "Jumping Jack",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains full body through controlled movement."
    ],
    "instructions": [
      "Start with feet together and arms relaxed at your sides.",
      "Jump feet out to shoulder-width as you raise arms overhead.",
      "Briefly touch hands or keep arms straight above head.",
      "Jump feet back together and arms down to sides.",
      "Repeat at a brisk pace."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/jumping-jack.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/jumping-jack.mp4",
    "videoTitle": "Jumping Jack demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "full body",
      "deltoids",
      "adductors",
      "calves",
      "gluteus medius"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid slapping feet.",
      "Avoid incomplete arm raise.",
      "Avoid landing hard on heels."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Land softly",
      "Keep core engaged",
      "Full arm extension",
      "Stay light on feet"
    ],
    "breathing": "Breathe evenly throughout the movement.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-kettlebell-deadlift",
    "name": "Kettlebell Deadlift",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Place kettlebell between your feet; stand with feet hip-width apart.",
      "Hinge at hips and bend knees, keeping back flat and chest up.",
      "Grip the kettlebell handle with both hands.",
      "Drive through your heels to stand up, fully extending hips and knees.",
      "Lower the kettlebell to the floor under control by hinging at the hips."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/kettlebell-deadlift.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/kettlebell-deadlift.mp4",
    "videoTitle": "Kettlebell Deadlift demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "erector spinae",
      "quadriceps",
      "forearms"
    ],
    "equipment": [
      "Kettlebell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the lower back.",
      "Avoid letting kettlebell drift from body.",
      "Avoid locking knees early.",
      "Avoid shrugging shoulders."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Flat back",
      "Push through heels",
      "Engage glutes",
      "Keep kettlebell close"
    ],
    "breathing": "Exhale as you stand up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-kneeling-back-rotation-stretch",
    "name": "Kneeling Back Rotation Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains thoracic spine through controlled movement."
    ],
    "instructions": [
      "Kneel on the floor (all fours or lunge position).",
      "Place one hand behind your head or neck.",
      "Rotate elbow and upper body upward, opening chest.",
      "Hold for a moment at top of rotation.",
      "Return to start and repeat; switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-kneeling-back-rotation-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-kneeling-back-rotation-stretch.mp4",
    "videoTitle": "Kneeling Back Rotation Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "thoracic spine",
      "obliques",
      "pectorals",
      "latissimus dorsi"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rotating through lower back.",
      "Avoid forcing the stretch.",
      "Avoid letting hips move."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips stable",
      "Open chest fully",
      "Rotate through upper back",
      "Move slowly"
    ],
    "breathing": "Exhale as you rotate, inhale returning to start.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1346",
    "name": "Kneeling Lat Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Kneel and sit hips back on heels.",
      "Reach both arms forward, palms on floor.",
      "Push chest toward the ground.",
      "Hold the stretch, focusing on the long side body.",
      "Optionally shift hands to each side for more stretch."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-kneeling-lat-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-kneeling-lat-stretch.mp4",
    "videoTitle": "Kneeling Lat Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "teres major",
      "triceps brachii",
      "erector spinae"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching lower back excessively.",
      "Avoid bending elbows too much.",
      "Avoid letting hips lift off heels.",
      "Avoid tensing shoulders."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep arms straight",
      "Reach fingertips forward",
      "Drop chest down",
      "Relax neck and shoulders"
    ],
    "breathing": "Inhale deeply as you reach forward, exhale as you sink deeper into the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1771",
    "name": "Kneeling Triceps Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Kneel on the floor or mat.",
      "Raise one arm overhead then bend the elbow so your hand touches your upper back.",
      "Use your other hand to gently push on the bent elbow.",
      "Hold the stretch.",
      "Switch arms and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-kneeling-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-kneeling-triceps-extension.mp4",
    "videoTitle": "Kneeling Triceps Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "latissimus dorsi",
      "deltoids"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching the back.",
      "Avoid pushing too hard.",
      "Avoid letting elbow flare out."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back straight",
      "Elbow points up",
      "Gently press, don’t force",
      "Relax neck and shoulders"
    ],
    "breathing": "Breathe deeply and steadily throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0562",
    "name": "Landmine 180",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Stand facing the free end of the barbell with your feet about shoulder-width apart, and hold the barbell sleeve with both hands in front of your chest.",
      "Bend your knees slightly, brace your midsection, and keep your arms long but not locked.",
      "Rotate your shoulders and hips together to lower the barbell toward one hip.",
      "Drive through your feet and rotate across your body to sweep the barbell in an arc toward the opposite side.",
      "Control the barbell as it changes direction, and continue rotating side to side with your chest facing the barbell.",
      "Keep the movement smooth and balanced on both sides until the set is complete."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/landmine-180.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/landmine-180.mp4",
    "videoTitle": "Landmine 180 demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "obliques",
      "quadriceps"
    ],
    "equipment": [
      "Barbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid twisting only the arms while the torso stays still.",
      "Avoid letting the lower back arch as the bar moves.",
      "Avoid locking the knees and staying flat-footed.",
      "Avoid jerking the bar instead of controlling the arc."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Rotate hips and shoulders together",
      "Brace your core",
      "Move the bar in an arc",
      "Stay tall through the chest"
    ],
    "breathing": "Inhale as the barbell moves to one side, and exhale as you rotate it across to the other side.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0600",
    "name": "Leg Raise Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie on your back and extend your legs.",
      "Place your hands by your sides or behind your head.",
      "Simultaneously lift your legs and upper torso toward each other.",
      "Squeeze at the top of the movement.",
      "Lower your legs and upper body back down under control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/crunch-leg-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/crunch-leg-raise.mp4",
    "videoTitle": "Leg Raise Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "obliques"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching the lower back.",
      "Avoid using momentum.",
      "Avoid neck strain from pulling."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep lower back pressed to floor",
      "Move slowly",
      "Exhale at the crunch",
      "Don't use momentum"
    ],
    "breathing": "Exhale during the crunch, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-leg-raise-hip-lift",
    "name": "Leg Raise with Hip Lift",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie flat with arms at your sides and legs straight.",
      "Raise your legs up together towards the ceiling.",
      "At the top of the movement, press your legs up by lifting your hips off the ground.",
      "Pause, squeezing your abs.",
      "Lower your hips and legs back to the starting position slowly."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/leg-raise-hip-lift.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/leg-raise-hip-lift.mp4",
    "videoTitle": "Leg Raise with Hip Lift demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "lower back"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid arching lower back.",
      "Avoid not controlling the descent."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep legs together",
      "Don’t swing",
      "Lift hips with control",
      "Keep back flat"
    ],
    "breathing": "Exhale during hip lift, inhale during the descent.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0573",
    "name": "Lever Back Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains spine through controlled movement."
    ],
    "instructions": [
      "Adjust the machine so the back pad sits comfortably against your upper back and your feet are secured on the platform.",
      "Sit tall against the pad and grip the handles or side bars.",
      "Brace your core and lean your torso forward under control through the machine's range.",
      "Stop at the bottom when you feel a comfortable stretch and keep your feet pressed into the platform.",
      "Drive your torso back against the pad until you return to an upright position.",
      "Repeat smoothly without bouncing or jerking the pad."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-back-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-back-extension.mp4",
    "videoTitle": "Lever Back Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "spine",
      "glutes",
      "hamstrings"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum and bouncing out of the bottom position.",
      "Avoid pushing through a short, rushed range of motion.",
      "Avoid letting the feet lift or shift on the platform.",
      "Avoid hyperextending far past upright at the top."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Brace before you move",
      "Move through a smooth arc",
      "Keep feet firmly planted",
      "Return to tall posture"
    ],
    "breathing": "Inhale as you lean forward, then exhale as you extend back to an upright position.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0581",
    "name": "Lever High Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains upper back through controlled movement."
    ],
    "instructions": [
      "Adjust the seat so the handles start around upper-chest height when you sit down.",
      "Sit with your chest firmly against the pad and place your feet flat on the platform.",
      "Grab the handles with an overhand grip and straighten your arms without lifting your chest off the pad.",
      "Pull the handles back toward your upper ribs by driving your elbows down and back.",
      "Squeeze your shoulder blades together at the end of the pull.",
      "Return the handles forward under control until your arms are straight again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-high-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-high-row.mp4",
    "videoTitle": "Lever High Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper back",
      "biceps",
      "rear deltoids"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the shoulders up toward the ears as you pull.",
      "Avoid leaning off the chest pad to move the weight.",
      "Avoid letting the handles slam forward between reps.",
      "Avoid bending the wrists back instead of keeping them neutral."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest stays on pad",
      "Drive elbows back",
      "Squeeze shoulder blades",
      "Control the return"
    ],
    "breathing": "Exhale as you pull the handles toward you, and inhale as you return to the starting position.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-2611",
    "name": "Lever Horizontal Leg Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains quadriceps through controlled movement."
    ],
    "instructions": [
      "Sit on the leg press and adjust seat as needed.",
      "Place feet shoulder-width apart on platform.",
      "Push platform away by extending legs.",
      "Do not lock knees at the top position.",
      "Lower platform under control to start position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-horizontal-leg-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-horizontal-leg-press.mp4",
    "videoTitle": "Lever Horizontal Leg Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quadriceps",
      "gluteus maximus",
      "hamstrings",
      "adductors"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting knees cave in/out.",
      "Avoid lifting hips off seat.",
      "Avoid locking out knees.",
      "Avoid using too much weight."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep lower back pressed into seat",
      "Do not lock knees",
      "Feet flat and even pressure",
      "Control the descent"
    ],
    "breathing": "Exhale as you press up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1299",
    "name": "Lever Incline Hammer Chest Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains upper pectorals through controlled movement."
    ],
    "instructions": [
      "Adjust seat height for optimal handle position.",
      "Sit and grip handles with elbows bent.",
      "Press handles up and forward above chest.",
      "Avoid locking elbows completely.",
      "Lower handles slowly to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-incline-hammer-chest-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-incline-hammer-chest-press.mp4",
    "videoTitle": "Lever Incline Hammer Chest Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper pectorals",
      "anterior deltoids",
      "triceps brachii"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting elbows flare too wide.",
      "Avoid locking out elbows.",
      "Avoid arching back off seat.",
      "Avoid gripping handles unevenly."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Press upward and slightly forward",
      "Keep feet flat on floor",
      "Don't shrug shoulders",
      "Pause at top"
    ],
    "breathing": "Exhale as you press up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0582",
    "name": "Lever Kneeling Leg Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Adjust the machine so your knees line up with the machine's pivot point and your ankles sit securely under the pads.",
      "Kneel on the pad facing the machine, brace your torso against the support, and grip the handles.",
      "Start with your legs extended behind you and keep your hips still.",
      "Curl your heels up toward your glutes by bending your knees against the pads.",
      "Pause briefly at the top and squeeze your hamstrings.",
      "Lower the pads under control until your legs are straight again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-kneeling-leg-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-kneeling-leg-curl.mp4",
    "videoTitle": "Lever Kneeling Leg Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "glutes"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the hips off the pad during the curl.",
      "Avoid swinging the legs to start each rep.",
      "Avoid stopping short and not straightening the knees at the bottom.",
      "Avoid letting the ankles slip out of the pads."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips glued down",
      "Curl through the knees",
      "Move slowly on the way down",
      "Squeeze hamstrings at the top"
    ],
    "breathing": "Exhale as you curl your heels up, and inhale as you lower back to the start.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0584",
    "name": "Lever Lateral Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Adjust the seat so the machine arms line up with your shoulders when you sit down.",
      "Sit with your back against the pad and place your forearms or hands on the machine pads or handles.",
      "Start with your arms down at your sides and keep a soft bend in your elbows.",
      "Raise the machine arms out to your sides until your upper arms reach shoulder height.",
      "Pause briefly at the top without shrugging your shoulders.",
      "Lower the arms back down under control to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-lateral-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-lateral-raise.mp4",
    "videoTitle": "Lever Lateral Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "traps",
      "upper back"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid swinging or bouncing the weight at the bottom.",
      "Avoid lifting the arms far above shoulder height.",
      "Avoid letting the back come off the pad."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with the elbows",
      "Keep shoulders down",
      "Lift to shoulder height",
      "Control the lowering"
    ],
    "breathing": "Exhale as you raise the arms out to the sides, and inhale as you lower them back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0585",
    "name": "Lever Leg Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains quads through controlled movement."
    ],
    "instructions": [
      "Adjust the seat and backrest so your knees line up with the machine's pivot point.",
      "Sit back against the pad and place your shins behind the lower roller pad.",
      "Grip the handles and start with your knees bent and feet pointed forward.",
      "Straighten your knees to lift the pad until your legs are nearly straight.",
      "Pause briefly while keeping your thighs pressed into the seat.",
      "Lower the pad with control until your knees are bent again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-leg-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-leg-extension.mp4",
    "videoTitle": "Lever Leg Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quads",
      "hamstrings"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid knees sit too far forward or behind the machine pivot..",
      "Avoid swinging the weight up with momentum..",
      "Avoid locking the knees hard at the top..",
      "Avoid lifting the hips or lower back off the seat.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Line up knees with pivot",
      "Lift with your quads",
      "Keep hips on the seat",
      "Lower under control"
    ],
    "breathing": "Exhale as you straighten your knees, and inhale as you lower the pad back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0577",
    "name": "Lever Lying Chest Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Lie supine on the machine bench.",
      "Grip the handles firmly, elbows bent.",
      "Engage chest and press handles forward and up.",
      "Fully extend arms without locking out elbows.",
      "Slowly return to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-lying-chest-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-lying-chest-press.mp4",
    "videoTitle": "Lever Lying Chest Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "triceps brachii",
      "anterior deltoids"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting shoulders roll forward.",
      "Avoid lifting lower back off bench.",
      "Avoid using too much weight.",
      "Avoid allowing wrists to bend."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep feet flat on floor",
      "Don't overextend elbows",
      "Press evenly with both arms",
      "Squeeze chest at top"
    ],
    "breathing": "Exhale as you press up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0586",
    "name": "Lever Lying Leg Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Adjust the machine so your knees line up with the machine's pivot and the pad rests against the back of your lower legs above your heels.",
      "Lie face down on the bench with your legs straight and grab the handles or bench edges for support.",
      "Press your hips into the pad and point your toes forward to set your start position.",
      "Curl the pad upward by bending your knees until your heels move toward your glutes.",
      "Pause briefly at the top while keeping your hips down and thighs on the pad.",
      "Lower the pad back down under control until your legs are straight again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-lying-leg-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-lying-leg-curl.mp4",
    "videoTitle": "Lever Lying Leg Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the hips off the pad at the top.",
      "Avoid using momentum to swing the pad upward.",
      "Avoid stopping short and not fully lowering the pad.",
      "Avoid feet turning sharply inward or outward during the curl."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips glued down",
      "Curl through the hamstrings",
      "Move slow on the way down",
      "Knees stay in line"
    ],
    "breathing": "Exhale as you curl the pad up, and inhale as you lower it back down under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0592",
    "name": "Lever Preacher Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Adjust the seat so your armpits sit close to the top of the preacher pad.",
      "Sit down and place the backs of your upper arms flat on the pad.",
      "Grip the machine handles with an underhand grip and straighten your arms to the start.",
      "Keep your chest up and curl the handles toward your shoulders by bending your elbows.",
      "Squeeze your biceps briefly at the top without lifting your upper arms off the pad.",
      "Lower the handles under control until your arms are nearly straight again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-preacher-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-preacher-curl.mp4",
    "videoTitle": "Lever Preacher Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid upper arms lifting off the pad as the handles rise.",
      "Avoid using the shoulders or rocking the torso to start the curl.",
      "Avoid letting the weight drop quickly on the way down.",
      "Avoid bending the wrists back instead of keeping them straight."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep upper arms glued down",
      "Curl only at the elbows",
      "Lift smooth, lower slower",
      "Keep wrists neutral"
    ],
    "breathing": "Exhale as you curl the handles up, and inhale as you lower them back down under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0593",
    "name": "Lever Reverse Hyperextension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Adjust the machine so your hips rest on the pad and your legs can hang freely.",
      "Lie face down with your torso supported and grip the handles or sides for stability.",
      "Place your feet against the foot pads and let your legs hang down under control.",
      "Brace your midsection and squeeze your glutes to raise your legs behind you.",
      "Lift until your legs are about in line with your torso without arching your lower back.",
      "Lower your legs slowly to the start position and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-reverse-hyperextension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-reverse-hyperextension.mp4",
    "videoTitle": "Lever Reverse Hyperextension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "lower back"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the legs up with momentum.",
      "Avoid arching the lower back at the top.",
      "Avoid letting the hips slide off the pad.",
      "Avoid bending and straightening the knees during each rep."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lift with your glutes",
      "Keep hips on the pad",
      "Control the swing",
      "Stop at torso level"
    ],
    "breathing": "Inhale as you lower your legs, and exhale as you raise them behind you.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1349",
    "name": "Lever Reverse T-Bar Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains upper back through controlled movement."
    ],
    "instructions": [
      "Adjust the seat or chest pad so the handles line up around mid-chest when you reach forward.",
      "Place your chest firmly against the pad and set your feet flat on the platform.",
      "Grab the handles with an overhand grip and straighten your arms without rounding your shoulders.",
      "Pull the handles toward your chest by driving your elbows back and out slightly.",
      "Squeeze your shoulder blades together at the end of the pull.",
      "Lower the handles under control until your arms are straight again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-reverse-t-bar-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-reverse-t-bar-row.mp4",
    "videoTitle": "Lever Reverse T-Bar Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper back",
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid bouncing the chest off the pad to move the handles.",
      "Avoid letting the upper back round at the start.",
      "Avoid yanking the weight and dropping it back fast."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest stays on pad",
      "Lead with your elbows",
      "Squeeze shoulder blades together",
      "Control the lowering"
    ],
    "breathing": "Exhale as you pull the handles toward your chest, and inhale as you lower them back under control.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0594",
    "name": "Lever Seated Calf Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Adjust the seat so the thigh pad rests securely on your thighs with your knees bent about 90 degrees.",
      "Place the balls of your feet on the footplate with your heels hanging off the edge.",
      "Grip the handles or seat and lift your heels to take the weight onto your calves.",
      "Press through the balls of your feet to raise your heels as high as you can.",
      "Pause briefly at the top while keeping your toes planted.",
      "Lower your heels slowly until you feel a stretch in your calves, then repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-seated-calf-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-seated-calf-raise.mp4",
    "videoTitle": "Lever Seated Calf Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "soleus",
      "ankle stabilizers"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing out of the bottom instead of lowering under control..",
      "Avoid letting the knees shift up and down during the rep..",
      "Avoid rolling the feet outward or inward on the platform..",
      "Avoid using only a short top-half range of motion.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive through big toe",
      "Lift heels straight up",
      "Control the lowering",
      "Keep knees still"
    ],
    "breathing": "Inhale as you lower your heels, and exhale as you press up onto the balls of your feet.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1452",
    "name": "Lever Seated Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Adjust seat and select appropriate resistance.",
      "Sit back and secure feet and handles as designed.",
      "Engage abs and flex spine forward in a crunch motion.",
      "Bring chest toward knees while exhaling.",
      "Control return to start and repeat."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "obliques",
      "hip flexors"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting hip flexors dominate.",
      "Avoid using excessive weight.",
      "Avoid rushing reps.",
      "Avoid partial range of motion."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move with abs, not hips",
      "Don't use momentum",
      "Controlled movement",
      "Full range of motion"
    ],
    "breathing": "Exhale as you crunch down, inhale as you return up.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Lever+Seated+Crunch+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1451",
    "name": "Lever Seated Dip",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Adjust the seat and select appropriate weight.",
      "Sit down and grip the handles firmly.",
      "Press the handles downward by extending your arms fully.",
      "Pause briefly at lockout.",
      "Return to the start position slowly."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-seated-dips.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-seated-dips.mp4",
    "videoTitle": "Lever Seated Dip demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "pectorals",
      "anterior deltoids"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid allowing elbows to flare out.",
      "Avoid using excessive weight.",
      "Avoid swinging or jerking movement."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows close",
      "Control the descent",
      "Do not lock elbows",
      "Sit upright"
    ],
    "breathing": "Exhale on pressing down, inhale on returning up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0597",
    "name": "Lever Seated Hip Abduction",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abductors through controlled movement."
    ],
    "instructions": [
      "Adjust the seat so your knees bend about 90 degrees and the thigh pads rest against the outside of your legs.",
      "Sit tall with your back against the pad, place your feet on the footrests, and grip the handles.",
      "Start with your legs together and your knees aligned with the machine's pivot.",
      "Drive your knees outward against the pads until your legs are as wide as your comfortable range allows.",
      "Pause briefly with your hips still on the seat.",
      "Bring your legs back together slowly until the pads nearly touch, then repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-seated-hip-abduction.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-seated-hip-abduction.mp4",
    "videoTitle": "Lever Seated Hip Abduction demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abductors",
      "glutes",
      "hamstrings"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning the torso forward or rocking back to move the weight..",
      "Avoid letting the legs snap back together on the return..",
      "Avoid lifting the hips off the seat at the widest point..",
      "Avoid turning the feet excessively to cheat the movement.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Sit tall",
      "Drive knees out",
      "Control the return",
      "Keep hips on seat"
    ],
    "breathing": "Exhale as you press your knees outward, and inhale as you return to the starting position.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0598",
    "name": "Lever Seated Hip Adduction",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains adductors through controlled movement."
    ],
    "instructions": [
      "Adjust the seat and pads so your knees line up with the machine's pivot point.",
      "Sit tall with your back against the pad, place your legs outside the thigh pads, and grab the handles.",
      "Set your feet flat on the footrests and start with your legs comfortably apart.",
      "Bring your legs together by pressing inward against the pads.",
      "Squeeze your inner thighs briefly when the pads come together.",
      "Return the pads outward slowly until you reach the start position without letting the weight slam."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-seated-hip-adduction.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-seated-hip-adduction.mp4",
    "videoTitle": "Lever Seated Hip Adduction demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "adductors",
      "hamstrings",
      "glutes"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning forward or lifting the lower back off the pad..",
      "Avoid letting the pads fly open on the way back..",
      "Avoid using short, bouncing reps instead of controlled motion..",
      "Avoid turning the feet and knees excessively to force the movement.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Sit tall",
      "Control both directions",
      "Squeeze inner thighs",
      "Keep hips still"
    ],
    "breathing": "Exhale as you press your legs together, and inhale as you return to the starting position.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0599",
    "name": "Lever Seated Leg Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Adjust the seat and pad so your knees line up with the machine’s pivot point.",
      "Sit back against the pad and place your lower legs under the roller just above your ankles.",
      "Grip the handles and keep your thighs pressed into the seat.",
      "Curl the pad down by bending your knees until your heels move toward the floor.",
      "Pause briefly and squeeze your hamstrings at the bottom.",
      "Lower the pad back up with control until your knees are nearly straight."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-seated-leg-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-seated-leg-curl.mp4",
    "videoTitle": "Lever Seated Leg Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the hips off the seat during the curl..",
      "Avoid using momentum and swinging the pad through the rep..",
      "Avoid letting the knees fully lock out at the top..",
      "Avoid setting the pad too high on the calves instead of above the ankles.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips glued down",
      "Curl through the heels",
      "Move only at knees",
      "Lower with control"
    ],
    "breathing": "Exhale as you curl the pad down, and inhale as you return it to the starting position.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0602",
    "name": "Lever Seated Reverse Fly",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Adjust the seat so the handles are about shoulder height when you sit down.",
      "Sit with your chest against the pad, feet flat on the floor, and grasp the handles with an overhand grip.",
      "Start with your arms in front of you and keep a soft bend in your elbows.",
      "Pull the handles out and back in a wide arc until your upper arms line up with your shoulders.",
      "Squeeze your rear shoulders and upper back at the end of the movement.",
      "Return the handles slowly to the start without letting the weight slam down."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-seated-reverse-fly.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-seated-reverse-fly.mp4",
    "videoTitle": "Lever Seated Reverse Fly demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "trapezius",
      "rhomboids"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid straightening the elbows and turning it into a press.",
      "Avoid letting the chest come off the pad.",
      "Avoid swinging the handles back with momentum."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with your elbows",
      "Keep chest on the pad",
      "Soft bend in elbows",
      "Squeeze shoulder blades together"
    ],
    "breathing": "Exhale as you pull the handles back, and inhale as you return to the starting position.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0604",
    "name": "Lever Shrug",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains traps through controlled movement."
    ],
    "instructions": [
      "Adjust the machine so the handles rest at your sides with your shoulders relaxed.",
      "Sit or stand against the pad and grasp the handles with a firm overhand grip.",
      "Straighten your arms and set your chest tall with your neck neutral.",
      "Lift your shoulders straight up toward your ears without bending your elbows.",
      "Pause briefly at the top while keeping your torso still.",
      "Lower your shoulders under control until they return to the start."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-shrug.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-shrug.mp4",
    "videoTitle": "Lever Shrug demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "traps",
      "shoulders"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the elbows and turning it into a row.",
      "Avoid rolling the shoulders forward or backward.",
      "Avoid leaning the torso to move the weight.",
      "Avoid jutting the chin forward as the shoulders rise."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Shoulders straight up",
      "Arms stay long",
      "Keep chest tall",
      "Control the lowering"
    ],
    "breathing": "Inhale at the bottom, exhale as you shrug your shoulders up, then inhale as you lower back down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0605",
    "name": "Lever Standing Calf Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Adjust the shoulder pads so they rest comfortably on your shoulders when you stand on the platform.",
      "Place the balls of your feet on the edge of the platform with your heels hanging off and grip the handles.",
      "Straighten your legs, brace your torso, and let your heels lower until you feel a stretch in your calves.",
      "Press through the balls of your feet to raise your heels as high as you can.",
      "Pause briefly at the top while staying balanced under the pads.",
      "Lower your heels under control back to the stretched start position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-standing-calf-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-standing-calf-raise.mp4",
    "videoTitle": "Lever Standing Calf Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "soleus",
      "ankle stabilizers"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing out of the bottom instead of lowering under control..",
      "Avoid bending the knees noticeably during the raise..",
      "Avoid rolling the ankles inward or outward as the heels lift..",
      "Avoid using a short range and stopping before the heels fully lower.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive through big toe",
      "Lift heels straight up",
      "Use full ankle range",
      "Control the lowering"
    ],
    "breathing": "Inhale as you lower your heels, and exhale as you press up onto the balls of your feet.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-2286",
    "name": "Lever Standing Hip Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Adjust the machine to your height.",
      "Place one foot on platform, chest against pad.",
      "Brace core and grasp handles for balance.",
      "Extend hip, pressing lever back with heel.",
      "Return to starting position and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-standing-hip-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-standing-hip-extension.mp4",
    "videoTitle": "Lever Standing Hip Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "erector spinae"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid excessive lower back arch.",
      "Avoid using momentum.",
      "Avoid letting knee lock out.",
      "Avoid not completing full extension."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive through heel",
      "Keep knee slightly bent",
      "Don't arch lower back",
      "Pause at top briefly"
    ],
    "breathing": "Exhale as you extend hip, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-lever-standing-rear-kick",
    "name": "Lever Standing Rear Kick",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Adjust the lever machine pad to chest height and select weight.",
      "Place working foot on the platform.",
      "Hold handles and brace core.",
      "Extend hip by pushing foot backward as far as comfortable.",
      "Return slowly to starting position and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-standing-rear-kick.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-standing-rear-kick.mp4",
    "videoTitle": "Lever Standing Rear Kick demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "erector spinae"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using lower back to lift.",
      "Avoid swinging leg with momentum.",
      "Avoid not controlling the negative."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with heel",
      "Keep core tight",
      "Avoid arching the back",
      "Squeeze glute at top"
    ],
    "breathing": "Exhale as you kick back, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-lever-t-bar-row",
    "name": "Lever T-Bar Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Lie prone on the chest pad of the T-bar row machine and grasp the handles.",
      "Brace your upper body and retract your shoulder blades.",
      "Pull the handles toward your chest or lower ribs.",
      "Pause and squeeze your back at the top.",
      "Lower the weight under control to a full stretch."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-t-bar-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-t-bar-row.mp4",
    "videoTitle": "Lever T-Bar Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "rhomboids",
      "rear deltoids",
      "trapezius",
      "biceps brachii"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching lower back.",
      "Avoid not fully extending arms.",
      "Avoid bouncing weights.",
      "Avoid letting shoulders round forward."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Pinch shoulder blades",
      "Drive elbows back",
      "Keep chest on pad",
      "Full stretch at bottom"
    ],
    "breathing": "Exhale as you row up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0607",
    "name": "Lever Triceps Extension",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Adjust the seat so the handles line up with about eye or forehead level when you sit down.",
      "Sit with your back against the pad and place your feet flat on the floor.",
      "Grip the handles with your palms facing down and straighten your arms in front of you.",
      "Keep your upper arms still and bend your elbows to lower the handles toward your forehead.",
      "Pause briefly when your elbows are fully bent and the handles are close to your head.",
      "Press the handles away by straightening your elbows until your arms are extended again."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-triceps-extension.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-triceps-extension.mp4",
    "videoTitle": "Lever Triceps Extension demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "shoulders"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid elbows flare wide out to the sides..",
      "Avoid shoulders roll forward and the chest collapses..",
      "Avoid handles are dropped quickly toward the head..",
      "Avoid upper arms swing back and forth during the rep.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows tucked",
      "Upper arms stay still",
      "Move only at elbows",
      "Control both directions"
    ],
    "breathing": "Inhale as you bend your elbows to lower the handles, and exhale as you straighten your arms to press them away.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-lying-hip-lift-on-stability-ball",
    "name": "Lying Hip Lift on Stability Ball",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Lie on your back with arms by your sides and feet on the stability ball.",
      "Bend knees at 90 degrees and keep feet hip-width apart.",
      "Drive through your heels and squeeze your glutes to lift your hips.",
      "Pause at the top, keeping your body in a straight line.",
      "Lower your hips back down with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lying-hip-lift-on-stability-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lying-hip-lift-on-stability-ball.mp4",
    "videoTitle": "Lying Hip Lift on Stability Ball demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "hamstrings",
      "lower back",
      "core"
    ],
    "equipment": [
      "Stability Ball"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting knees collapse.",
      "Avoid overarching lower back.",
      "Avoid dropping hips too low."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Press through heels",
      "Squeeze glutes",
      "Keep core engaged",
      "Avoid overextending back"
    ],
    "breathing": "Exhale when lifting hips, inhale when lowering hips.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0865",
    "name": "Lying Leg Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie flat on your back, legs straight.",
      "Keep arms at your sides or under hips.",
      "Lift legs upward, keeping knees straight.",
      "Raise legs until hips come up slightly.",
      "Lower legs slowly without touching the floor."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lying-floor-leg-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lying-floor-leg-raise.mp4",
    "videoTitle": "Lying Leg Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "obliques"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching lower back.",
      "Avoid using momentum.",
      "Avoid touching feet to ground between reps."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Engage core",
      "Keep lower back down",
      "Control descent",
      "Avoid swinging"
    ],
    "breathing": "Exhale as you raise legs, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-quadriceps-lying-stretch",
    "name": "Lying Quadriceps Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains quadriceps through controlled movement."
    ],
    "instructions": [
      "Lie on your stomach with legs extended.",
      "Bend one knee, bringing heel toward glute.",
      "Reach back and grasp ankle with hand.",
      "Gently pull heel closer to glute until a stretch is felt.",
      "Hold, then switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-quadriceps-lying-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-quadriceps-lying-stretch.mp4",
    "videoTitle": "Lying Quadriceps Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quadriceps",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling too hard.",
      "Avoid letting pelvis lift.",
      "Avoid knee splaying out."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Knees together",
      "Relax neck",
      "Do not force",
      "Hips flat"
    ],
    "breathing": "Exhale as you pull, inhale to release.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-lying-scissor-kick-female",
    "name": "Lying Scissor Kick",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains hip flexors through controlled movement."
    ],
    "instructions": [
      "Lie on your back with legs extended and arms at your sides.",
      "Lift both legs a few inches off the ground, keeping them straight.",
      "Alternate raising one leg while lowering the other in a scissor motion.",
      "Continue to alternate legs in a controlled manner.",
      "Keep your head and shoulders relaxed, core engaged."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lying-scissor-kick-female.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lying-scissor-kick-female.mp4",
    "videoTitle": "Lying Scissor Kick demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hip flexors",
      "rectus abdominis",
      "obliques",
      "lower abs"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching lower back.",
      "Avoid moving too fast.",
      "Avoid letting legs touch ground."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep core braced",
      "Move legs with control",
      "Don't touch floor",
      "Point toes"
    ],
    "breathing": "Exhale as legs rise, inhale as legs lower.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1002",
    "name": "Lying Straight Leg Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains hip flexors through controlled movement."
    ],
    "instructions": [
      "Lie flat on your back, arms at sides.",
      "Extend legs fully, feet together.",
      "Lift legs straight up to vertical.",
      "Pause briefly at the top.",
      "Lower legs down slowly but don’t touch floor."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lying-straight-leg-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lying-straight-leg-raise.mp4",
    "videoTitle": "Lying Straight Leg Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hip flexors",
      "rectus abdominis",
      "lower abdominals"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching lower back.",
      "Avoid using momentum.",
      "Avoid separation of legs."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep lower back flat",
      "Control leg movement",
      "Squeeze abs",
      "Don’t let heels touch"
    ],
    "breathing": "Exhale as you lift legs, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0640",
    "name": "Medicine Ball Wall Sit-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Sit on the floor facing a wall, knees bent.",
      "Hold a medicine ball at your chest.",
      "Lie back, then perform a sit-up.",
      "At the top, throw the ball against the wall.",
      "Catch the rebound and lower back down."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/medicine-ball-sit-up-wall.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/medicine-ball-sit-up-wall.mp4",
    "videoTitle": "Medicine Ball Wall Sit-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "obliques",
      "shoulders"
    ],
    "equipment": [
      "Weighted"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning too far back.",
      "Avoid using arms instead of core.",
      "Avoid missing the ball."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Engage abs",
      "Full range of motion",
      "Coordinate throw and catch",
      "Keep feet grounded"
    ],
    "breathing": "Exhale as you sit up/throw, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1405",
    "name": "Middle Back Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains middle back through controlled movement."
    ],
    "instructions": [
      "Sit or stand with feet hip-width apart.",
      "Extend your arms straight in front and clasp your hands.",
      "Round your upper back and push your hands forward.",
      "Tuck your chin slightly toward your chest.",
      "Hold the stretch for 20–30 seconds and release."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "middle back",
      "latissimus dorsi",
      "rhomboids",
      "erector spinae"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching the lower back instead of rounding the upper back.",
      "Avoid holding breath.",
      "Avoid bouncing during the stretch."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Round your upper back",
      "Keep arms extended",
      "Relax your shoulders",
      "Hold the position steady"
    ],
    "breathing": "Breathe slowly and evenly throughout the stretch.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Middle+Back+Stretch+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1403",
    "name": "Neck Side Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains sternocleidomastoid through controlled movement."
    ],
    "instructions": [
      "Sit or stand with good posture.",
      "Slowly tilt your head to one side, ear towards shoulder.",
      "Hold the stretch for 15-30 seconds.",
      "Return to center.",
      "Repeat on the opposite side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-neck-side-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-neck-side-stretch.mp4",
    "videoTitle": "Neck Side Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "sternocleidomastoid",
      "scalenes",
      "upper trapezius"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid forcing the stretch.",
      "Avoid turning the head instead of tilting.",
      "Avoid using jerky movements."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Don't shrug shoulders",
      "Keep shoulders level",
      "Move slowly",
      "Feel a gentle stretch"
    ],
    "breathing": "Breathe normally throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-old-school-reverse-extensions",
    "name": "Old School Reverse Extensions",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Lie face down on the floor or bench with elbows bent and hands at your sides.",
      "Position elbows by your torso.",
      "Straighten your arms fully behind you, contracting your triceps.",
      "Pause and squeeze at full extension.",
      "Return to the start in a controlled manner."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/old-school-reverse-extensions.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/old-school-reverse-extensions.mp4",
    "videoTitle": "Old School Reverse Extensions demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "posterior deltoids",
      "latissimus dorsi"
    ],
    "equipment": [
      "Bench"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using body momentum.",
      "Avoid not achieving full extension.",
      "Avoid letting elbows flare out."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows tight to torso",
      "Extend arms fully",
      "Squeeze triceps at the top",
      "Avoid swinging arms"
    ],
    "breathing": "Exhale as you extend your arms, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-otis-ups",
    "name": "Otis-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Advanced",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie on your back with knees bent and feet anchored.",
      "Hold a weight with both hands, arms fully extended above your chest.",
      "Engage your core and sit up, keeping arms straight and weight overhead.",
      "Reach an upright seated position.",
      "Lower yourself back down under control with arms extended."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/otis-ups.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/otis-ups.mp4",
    "videoTitle": "Otis-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "obliques",
      "hip flexors",
      "shoulders"
    ],
    "equipment": [
      "Weighted"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending arms.",
      "Avoid dropping weight forward.",
      "Avoid using momentum to sit up."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep arms locked out",
      "Do not swing weight",
      "Engage abs fully",
      "Maintain slow control"
    ],
    "breathing": "Exhale as you sit up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1259",
    "name": "Overhead Chest Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Stand upright with feet hip-width apart.",
      "Interlace fingers and stretch arms straight overhead.",
      "Gently pull arms back behind head.",
      "Squeeze shoulder blades together.",
      "Hold the stretch for 15-30 seconds."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-above-head-chest-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-above-head-chest-stretch.mp4",
    "videoTitle": "Overhead Chest Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "anterior deltoid",
      "biceps"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid hyperextending lower back.",
      "Avoid bending elbows.",
      "Avoid letting shoulders shrug."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep arms straight",
      "Open the chest",
      "Maintain tall posture",
      "Avoid arching lower back"
    ],
    "breathing": "Breathe deeply and steadily throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-lever-pec-deck-fly",
    "name": "Pec Deck Fly",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Adjust seat and sit with back against pad.",
      "Place forearms on pads with elbows slightly bent.",
      "Bring arms together in a wide arc.",
      "Squeeze chest at the end of movement.",
      "Return slowly to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lever-pec-deck-fly.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lever-pec-deck-fly.mp4",
    "videoTitle": "Pec Deck Fly demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "anterior deltoids",
      "biceps"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid locking elbows.",
      "Avoid arching lower back.",
      "Avoid using too much weight."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows soft",
      "Squeeze chest at peak",
      "Maintain back on pad",
      "Control return phase"
    ],
    "breathing": "Exhale as you bring arms together, inhale as you open.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1388",
    "name": "Peroneals Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains peroneals through controlled movement."
    ],
    "instructions": [
      "Sit with one leg crossed over the other.",
      "Grasp the foot and gently pull it inward.",
      "Turn the sole toward your midline.",
      "Hold for 20-30 seconds.",
      "Switch sides and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-peroneals-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-peroneals-stretch.mp4",
    "videoTitle": "Peroneals Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "peroneals",
      "gastrocnemius",
      "soleus"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid stretching too forcefully.",
      "Avoid not holding long enough.",
      "Avoid incorrect foot positioning."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Gentle stretch",
      "Don't force movement",
      "Keep knee straight",
      "Hold steady"
    ],
    "breathing": "Breathe normally throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-corkscrew-pilates",
    "name": "Pilates Corkscrew",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains abdominals through controlled movement."
    ],
    "instructions": [
      "Lie on back, arms by side, legs straight up.",
      "Engage core, lift hips off mat gently.",
      "Circle legs together in a clockwise motion.",
      "Lower hips as legs complete the circle.",
      "Reverse the circle direction."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/corkscrew-pilates.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/corkscrew-pilates.mp4",
    "videoTitle": "Pilates Corkscrew demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abdominals",
      "obliques",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching lower back.",
      "Avoid swinging legs.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Abs tight",
      "Control the motion",
      "Keep shoulders down",
      "Slow and steady"
    ],
    "breathing": "Exhale as you circle legs, inhale to prepare.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-hundred-pilates",
    "name": "Pilates Hundred",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains abdominals through controlled movement."
    ],
    "instructions": [
      "Lie on back, legs in tabletop or extended.",
      "Lift head, neck, shoulders off mat.",
      "Extend arms at sides, hovering above floor.",
      "Pump arms up and down vigorously.",
      "Inhale for 5 pumps, exhale for 5 pumps; repeat to 100."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/hundred-pilates.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/hundred-pilates.mp4",
    "videoTitle": "Pilates Hundred demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abdominals",
      "obliques",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid neck strain.",
      "Avoid arching lower back.",
      "Avoid rapid, shallow breathing."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Engage core",
      "Keep lower back down",
      "Strong arm pulses",
      "Steady breath"
    ],
    "breathing": "Inhale for 5 pumps, exhale for 5 pumps, continue cycle.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-plyo-side-lunge-stretch",
    "name": "Plyometric Side Lunge Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains adductors through controlled movement."
    ],
    "instructions": [
      "Stand with feet wider than hip-width apart.",
      "Shift your weight to one side, bending the knee and keeping the opposite leg straight.",
      "Drop into a deep lunge while maintaining upright posture.",
      "Push off the bent leg and return to starting position.",
      "Repeat to the opposite side in a dynamic, alternating fashion."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-plyo-side-lunge-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-plyo-side-lunge-stretch.mp4",
    "videoTitle": "Plyometric Side Lunge Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "adductors",
      "glutes",
      "quadriceps",
      "hamstrings"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting knee cave inward.",
      "Avoid lifting heel off the ground.",
      "Avoid rounding the back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep chest up",
      "Push hips back",
      "Knee in line with toes",
      "Alternate sides smoothly"
    ],
    "breathing": "Inhale as you prepare and exhale moving into each lunge.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1429",
    "name": "Pull-Up (Wide Grip)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Grip pull-up bar with hands wider than shoulders, palms overhand.",
      "Hang with arms fully extended and core tight.",
      "Pull chest up to bar, driving elbows down and out.",
      "Pause at the top, squeeze back muscles.",
      "Lower down slowly to full extension."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/pull-up-wide-front-grip.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/pull-up-wide-front-grip.mp4",
    "videoTitle": "Pull-Up (Wide Grip) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "trapezius",
      "rhomboids",
      "biceps brachii"
    ],
    "equipment": [
      "Pull-Up Bar"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid partial reps.",
      "Avoid using momentum.",
      "Avoid shrugging shoulders."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows flared out",
      "Lead with chest",
      "Engage lats",
      "Avoid swinging"
    ],
    "breathing": "Exhale as you pull up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-chin-ups-pull-ups",
    "name": "Pull-Up / Chin-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Stand under a pull-up bar and grip it with your chosen grip (overhand for pull-up, underhand for chin-up).",
      "Hang at full arm extension with shoulders engaged.",
      "Brace your core and pull your chest up toward the bar by driving elbows down.",
      "Clear the bar with your chin or chest as you squeeze your lats.",
      "Lower yourself under control to the starting hang position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/chin-ups-pull-ups.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/chin-ups-pull-ups.mp4",
    "videoTitle": "Pull-Up / Chin-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps brachii",
      "brachialis",
      "rhomboids",
      "trapezius",
      "rear deltoids"
    ],
    "equipment": [
      "Pull-Up Bar"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid not going to full hang.",
      "Avoid using leg kick or swing.",
      "Avoid chin not over the bar.",
      "Avoid shrugging shoulders."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with chest",
      "Drive elbows down",
      "Don't swing",
      "Engage shoulders"
    ],
    "breathing": "Exhale as you pull up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-push-ups",
    "name": "Push-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Begin in a plank with hands under shoulders.",
      "Engage core and glutes.",
      "Lower chest toward floor, elbows at 45 degrees.",
      "Pause briefly when close to ground.",
      "Press back up to plank position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/push-ups.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/push-ups.mp4",
    "videoTitle": "Push-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "triceps",
      "anterior deltoids",
      "core"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting hips sag.",
      "Avoid flaring elbows too wide.",
      "Avoid incomplete range of motion."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep body straight",
      "Engage core",
      "Elbows 45 degrees",
      "Lower under control"
    ],
    "breathing": "Inhale as you lower, exhale as you push up.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0669",
    "name": "Rear Deltoid Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains posterior deltoid through controlled movement."
    ],
    "instructions": [
      "Extend one arm across your chest at shoulder height.",
      "Use opposite hand to pull arm towards your body.",
      "Hold the stretch for 20-30 seconds.",
      "Release and return to start.",
      "Repeat on the other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-rear-deltoid-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-rear-deltoid-stretch.mp4",
    "videoTitle": "Rear Deltoid Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "posterior deltoid",
      "rhomboids",
      "trapezius"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting the shoulder.",
      "Avoid twisting the upper body.",
      "Avoid forcing the stretch."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Relax shoulder",
      "Arm stays at shoulder height",
      "Gentle pull",
      "No twisting torso"
    ],
    "breathing": "Breathe normally throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-hip-flexor-stretch-rear-foot-elevated",
    "name": "Rear Foot Elevated Hip Flexor Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hip flexors through controlled movement."
    ],
    "instructions": [
      "Stand with your back to a bench; place one foot on the bench.",
      "Step the front foot forward and lower into a lunge.",
      "Tuck pelvis under, keeping chest tall.",
      "Lean gently forward to intensify the stretch.",
      "Hold, then switch legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-hip-flexor-stretch-rear-foot-elevated.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-hip-flexor-stretch-rear-foot-elevated.mp4",
    "videoTitle": "Rear Foot Elevated Hip Flexor Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hip flexors",
      "rectus femoris",
      "quadriceps"
    ],
    "equipment": [
      "Stable Elevated Surface"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid overarching lower back.",
      "Avoid knee traveling past toes.",
      "Avoid leaning forward."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Torso upright",
      "Pelvis tucked",
      "Front knee over ankle",
      "Breathe"
    ],
    "breathing": "Inhale to prepare, exhale as you sink into the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-band-high-fly",
    "name": "Resistance Band High Fly",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Anchor resistance band above shoulder height.",
      "Grasp handles and step forward for tension.",
      "Start with arms raised wide, aligned with shoulders.",
      "Pull arms downward and together in a wide arc.",
      "Squeeze chest, then return slowly to start."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/band-high-fly.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/band-high-fly.mp4",
    "videoTitle": "Resistance Band High Fly demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "anterior deltoids",
      "serratus anterior",
      "biceps"
    ],
    "equipment": [
      "Band"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid overextending elbows.",
      "Avoid letting shoulders shrug.",
      "Avoid losing tension at top."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep slight bend in elbows",
      "Control movement",
      "Squeeze chest at bottom",
      "Don't let band snap back"
    ],
    "breathing": "Exhale as you bring arms together, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0872",
    "name": "Reverse Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abdominals through controlled movement."
    ],
    "instructions": [
      "Lie on your back, arms at your sides, knees bent, and feet off the ground.",
      "Engage your core and lift your legs, bringing knees toward your chest.",
      "Lift hips off the floor in a curling motion.",
      "Pause and squeeze your abs at the top.",
      "Lower your hips back down slowly, keeping control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/reverse-crunch-female.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/reverse-crunch-female.mp4",
    "videoTitle": "Reverse Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abdominals",
      "obliques",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum to swing legs.",
      "Avoid not controlling the descent.",
      "Avoid letting lower back arch off the floor."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move slowly",
      "Don't swing legs",
      "Keep core braced",
      "Avoid arching lower back"
    ],
    "breathing": "Exhale as you lift hips, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0672",
    "name": "Reverse Dip Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains triceps through controlled movement."
    ],
    "instructions": [
      "Sit with legs extended and arms behind your hips.",
      "Place hands flat on the floor, fingers pointing forward.",
      "Press through your palms to lift your chest up.",
      "Keep your arms long without locking elbows.",
      "Hold for the stretch, then slowly lower and relax."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-reverse-dip.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-reverse-dip.mp4",
    "videoTitle": "Reverse Dip Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "triceps",
      "deltoids",
      "pectorals"
    ],
    "equipment": [
      "Stable Support"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid locking elbows tightly.",
      "Avoid letting shoulders round forward.",
      "Avoid overarching lower back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lift chest tall",
      "Keep elbows soft",
      "Open shoulders",
      "Avoid slumping"
    ],
    "breathing": "Breathe deeply and steadily throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0673",
    "name": "Reverse Grip Machine Lat Pulldown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Adjust the seat so your knees fit snugly under the pads and place your feet flat on the floor.",
      "Reach up and grab the handles with an underhand grip about shoulder-width apart.",
      "Sit tall with your chest up and arms fully extended overhead.",
      "Pull the handles down toward your upper chest by driving your elbows down and back.",
      "Squeeze your upper back and lats at the bottom without leaning far backward.",
      "Slowly let the handles rise until your arms are straight again while keeping control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/reverse-grip-machine-lat-pulldown.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/reverse-grip-machine-lat-pulldown.mp4",
    "videoTitle": "Reverse Grip Machine Lat Pulldown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps",
      "forearms"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning far back and turning it into a row.",
      "Avoid pulling the handles behind the neck.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid letting the weight slam back at the top."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest up",
      "Drive elbows down",
      "Keep wrists straight",
      "Control the return"
    ],
    "breathing": "Inhale as the handles rise back up, and exhale as you pull them down toward your chest.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-2327",
    "name": "Reverse Grip Pull-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Grab the bar with palms facing you (supinated grip), hands shoulder-width apart.",
      "Hang with arms fully extended and scapula engaged.",
      "Pull your chest up towards the bar, leading with your elbows.",
      "Clear your chin above the bar, squeezing at the top.",
      "Lower yourself back to the starting position with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/reverse-grip-pull-up.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/reverse-grip-pull-up.mp4",
    "videoTitle": "Reverse Grip Pull-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps",
      "rhomboids",
      "forearms"
    ],
    "equipment": [
      "Pull-Up Bar"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid not extending arms.",
      "Avoid using momentum.",
      "Avoid craning neck over bar."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest to bar",
      "Elbows drive down",
      "No swinging",
      "Full arm extension"
    ],
    "breathing": "Exhale pulling up, inhale lowering down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0207",
    "name": "Reverse-Grip Cable Lat Pulldown",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Set the cable bar attachment and sit with knees secured under the pad.",
      "Grasp the bar with a reverse (supinated) shoulder-width grip.",
      "Lean back slightly, chest up, arms fully extended.",
      "Pull the bar down to your upper chest by contracting your lats.",
      "Slowly return the bar to the start position with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-bar-lateral-pulldown-reverse-grip.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-bar-lateral-pulldown-reverse-grip.mp4",
    "videoTitle": "Reverse-Grip Cable Lat Pulldown demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps brachii",
      "teres major",
      "rhomboids",
      "lower trapezius"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using too much momentum.",
      "Avoid letting shoulders round.",
      "Avoid leaning too far back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Pull elbows down",
      "Keep chest up",
      "Don’t swing the torso",
      "Grip the bar tightly"
    ],
    "breathing": "Exhale as you pull down, inhale as you return up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-ring-high-row",
    "name": "Ring High Row",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rhomboids through controlled movement."
    ],
    "instructions": [
      "Adjust rings to chest height and grip handles with neutral grip.",
      "Lean back with feet forward and body straight.",
      "Engage core, keep arms extended.",
      "Row your chest toward the rings, retracting shoulder blades.",
      "Lower body back to start under control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/ring-high-row.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/ring-high-row.mp4",
    "videoTitle": "Ring High Row demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rhomboids",
      "latissimus dorsi",
      "biceps brachii",
      "rear deltoids",
      "trapezius"
    ],
    "equipment": [
      "Gymnastic Rings"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid sagging hips.",
      "Avoid shrugging shoulders.",
      "Avoid elbows flaring excessively.",
      "Avoid incomplete range."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Squeeze shoulder blades",
      "Keep body aligned",
      "Control each rep",
      "Pull elbows high"
    ],
    "breathing": "Exhale as you pull, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-rotate-push-up-female",
    "name": "Rotational Push-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Begin in a standard push-up position.",
      "Lower your chest toward the floor.",
      "As you press up, rotate your torso and lift one arm toward the ceiling.",
      "Hold briefly, keeping hips square.",
      "Return to start, repeat on the other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/rotate-push-up-female.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/rotate-push-up-female.mp4",
    "videoTitle": "Rotational Push-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "deltoids",
      "triceps",
      "obliques",
      "serratus anterior"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting hips sag.",
      "Avoid twisting too fast.",
      "Avoid losing shoulder alignment."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Rotate from torso",
      "Stack shoulders",
      "Keep core tight",
      "Breathe evenly"
    ],
    "breathing": "Exhale when pushing up and rotating, inhale when lowering.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1585",
    "name": "Runner's Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hip flexors through controlled movement."
    ],
    "instructions": [
      "Step one foot forward into a lunge, keeping the rear leg extended.",
      "Place both hands on either side of the front foot.",
      "Lower your hips gently, keeping back leg straight.",
      "Lift your chest for deeper stretch.",
      "Hold, then switch legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-runners-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-runners-stretch.mp4",
    "videoTitle": "Runner's Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hip flexors",
      "hamstrings",
      "quadriceps",
      "gluteus maximus"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting knee go over toes.",
      "Avoid dropping hips too low.",
      "Avoid arching the back excessively."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back leg long",
      "Sink hips down",
      "Lift chest",
      "Square your hips"
    ],
    "breathing": "Inhale as you get into position, exhale as you deepen the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0211",
    "name": "Russian Twist on Stability Ball (Arms Straight)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Sit on a stability ball and walk feet forward until shoulders rest on the ball.",
      "Keep knees bent at 90 degrees, hips lifted in a bridge position.",
      "Extend arms straight toward the ceiling with hands together.",
      "Rotate torso and arms as one unit to the left.",
      "Return to center, then rotate to the right, repeating for reps."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/russian-twist-on-stability-ball-arms-straight.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/russian-twist-on-stability-ball-arms-straight.mp4",
    "videoTitle": "Russian Twist on Stability Ball (Arms Straight) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "rectus abdominis",
      "transverse abdominis",
      "hip flexors"
    ],
    "equipment": [
      "Stability Ball"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting hips drop.",
      "Avoid bending arms.",
      "Avoid rotating too quickly."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep arms extended",
      "Engage core",
      "Move smoothly",
      "Avoid sagging hips"
    ],
    "breathing": "Exhale during each rotation, inhale as you return to center.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-3012",
    "name": "Scapula Dips",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains traps through controlled movement."
    ],
    "instructions": [
      "Start in a straight-arm support on parallel bars or dip bars with your elbows locked and shoulders stacked over your hands.",
      "Lift your chest and brace your trunk while keeping your legs still under you.",
      "Lower your body a few inches by letting your shoulders rise toward your ears without bending your elbows.",
      "Press down through your hands to pull your shoulders away from your ears and raise your body back up.",
      "Repeat with slow, controlled shoulder movement while keeping your arms straight the whole time."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/scapula-dips.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/scapula-dips.mp4",
    "videoTitle": "Scapula Dips demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "traps",
      "rhomboids",
      "deltoids"
    ],
    "equipment": [
      "Parallel Bars"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the elbows like a regular dip.",
      "Avoid swinging the legs or torso to create momentum.",
      "Avoid shrugging up and never pressing back down.",
      "Avoid dropping too far and losing shoulder control."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows locked",
      "Shoulders away from ears",
      "Move only at shoulders",
      "Stay tall through chest"
    ],
    "breathing": "Inhale as you lower into the shoulder shrug, and exhale as you press down to lift your body back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0285",
    "name": "Seated Alternating Dumbbell Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Sit with back against support and feet flat.",
      "Hold dumbbells at your sides, palms facing in.",
      "Curl one dumbbell while rotating palm up.",
      "Lower to starting position and alternate arms.",
      "Repeat, keeping back straight and elbows close to sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-alternate-seated-biceps-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-alternate-seated-biceps-curl.mp4",
    "videoTitle": "Seated Alternating Dumbbell Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "brachialis",
      "brachioradialis",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid elbows flaring.",
      "Avoid rocking the torso.",
      "Avoid moving both arms together."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows stationary",
      "Rotate palm up during curl",
      "Don't swing weights",
      "Engage your core"
    ],
    "breathing": "Exhale as you curl up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-sitting-bent-over-back-stretch",
    "name": "Seated Bent Over Back Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains erectors through controlled movement."
    ],
    "instructions": [
      "Sit comfortably on the floor, legs extended or crossed.",
      "Hinge forward at the hips, keeping back relaxed.",
      "Let arms reach forward toward feet or floor.",
      "Lower your chest toward your knees, breathing deeply.",
      "Hold the stretch and relax into the position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-sitting-bent-over-back-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-sitting-bent-over-back-stretch.mp4",
    "videoTitle": "Seated Bent Over Back Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "erectors",
      "latissimus dorsi",
      "hamstrings",
      "trapezius"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding excessively.",
      "Avoid forcing stretch.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Relax neck",
      "Hinge at hips",
      "Keep stretch gentle",
      "Breathe deeply"
    ],
    "breathing": "Inhale before bending, exhale as you fold forward.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-boat-stretch",
    "name": "Seated Boat Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains adductors through controlled movement."
    ],
    "instructions": [
      "Sit on the floor with back straight.",
      "Bring soles of feet together and let knees drop out.",
      "Hold ankles or feet for support.",
      "Gently pull feet closer and lean forward slightly.",
      "Hold position without bouncing."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-boat-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-boat-stretch.mp4",
    "videoTitle": "Seated Boat Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "adductors",
      "lower back",
      "gluteus maximus"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid forcing knees down.",
      "Avoid hunching shoulders.",
      "Avoid bouncing during stretch."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep chest up",
      "Relax knees toward floor",
      "Avoid rounding back",
      "Go only as far as comfortable"
    ],
    "breathing": "Breathe deeply and regularly while holding the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0208",
    "name": "Seated Cable Row (V-Grip)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Sit on the cable row machine and place feet on the foot platform.",
      "Grab the V-grip handle with both hands, arms extended.",
      "Maintain a straight back and slight knee bend.",
      "Pull the handle toward your abdomen, retracting your shoulder blades.",
      "Slowly extend arms to return to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-straight-back-seated-row-v-grip.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-straight-back-seated-row-v-grip.mp4",
    "videoTitle": "Seated Cable Row (V-Grip) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "rhomboids",
      "middle trapezius",
      "biceps brachii",
      "posterior deltoids"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid hunching the back.",
      "Avoid using momentum.",
      "Avoid allowing elbows to flare out."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back straight",
      "Drive elbows back",
      "Retract shoulder blades",
      "Don’t lean or round spine"
    ],
    "breathing": "Exhale as you row back, inhale as you extend forward.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0218",
    "name": "Seated Cable Row (Wide-Grip)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains upper back through controlled movement."
    ],
    "instructions": [
      "Sit down and place feet against the platform.",
      "Grasp the wide grip attachment with both hands.",
      "Keep your torso upright, arms fully extended.",
      "Pull the handle toward your upper abdomen, squeezing your upper back.",
      "Slowly release back to the start position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/cable-seated-row-wide-grip.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/cable-seated-row-wide-grip.mp4",
    "videoTitle": "Seated Cable Row (Wide-Grip) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "upper back",
      "posterior deltoids",
      "biceps brachii",
      "teres major"
    ],
    "equipment": [
      "Cable"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning back too far.",
      "Avoid letting elbows drop.",
      "Avoid rounding the back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep elbows high",
      "Squeeze shoulder blades",
      "Keep back neutral",
      "Don’t rock the torso"
    ],
    "breathing": "Exhale as you pull, inhale as you extend arms.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1390",
    "name": "Seated Calf Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Sit with legs extended straight in front.",
      "Loop a towel or band around one foot's ball.",
      "Keep knee straight and pull your toes toward you.",
      "Hold position, feeling stretch in calf.",
      "Repeat on the other leg."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-seated-calf-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-seated-calf-stretch.mp4",
    "videoTitle": "Seated Calf Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "soleus",
      "hamstrings"
    ],
    "equipment": [
      "Stable Seat"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the knee.",
      "Avoid rounding the back.",
      "Avoid pulling toes too forcefully."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep knee straight",
      "Flex ankle back",
      "Sit up tall",
      "Don't force the stretch"
    ],
    "breathing": "Breathe steadily and deeply throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0289",
    "name": "Seated Dumbbell Shoulder Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains deltoids through controlled movement."
    ],
    "instructions": [
      "Sit on a bench with back support and feet flat.",
      "Hold dumbbells at shoulder height, elbows bent.",
      "Press dumbbells overhead until arms are extended.",
      "Pause briefly at the top.",
      "Lower dumbbells to starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/dumbbell-bench-seated-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/dumbbell-bench-seated-press.mp4",
    "videoTitle": "Seated Dumbbell Shoulder Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "deltoids",
      "triceps brachii",
      "trapezius",
      "upper chest"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid arching back excessively.",
      "Avoid lowering weights too fast.",
      "Avoid letting elbows drop too low.",
      "Avoid pressing weights out in front."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back pressed to pad",
      "Do not arch lower back",
      "Press overhead",
      "Elbows under wrists"
    ],
    "breathing": "Exhale as you press up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0690",
    "name": "Seated Lower Back Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains erector spinae through controlled movement."
    ],
    "instructions": [
      "Sit with legs extended or crossed.",
      "Reach both arms straight in front of you.",
      "Slowly bend at your hips to lower your torso forward.",
      "Relax your back and shoulders.",
      "Hold stretch, then return to upright position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-seated-lower-back-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-seated-lower-back-stretch.mp4",
    "videoTitle": "Seated Lower Back Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "erector spinae",
      "gluteus maximus",
      "hamstrings"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding upper back excessively.",
      "Avoid forcing the stretch.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Reach with both arms",
      "Relax neck and head",
      "Hinge from hips",
      "Breathe and relax deeper"
    ],
    "breathing": "Inhale deeply before bending, exhale as you reach forward.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-2203",
    "name": "Seated Shoulder Flexor, Depressor, Retractor Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains deltoids through controlled movement."
    ],
    "instructions": [
      "Sit tall with feet flat.",
      "Lift arms overhead, reaching upward.",
      "Gently depress the shoulders away from your ears.",
      "Retract shoulder blades by pulling them slightly together.",
      "Hold for a stretch, breathing evenly."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-seated-shoulder-flexor-depresor-retractor.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-seated-shoulder-flexor-depresor-retractor.mp4",
    "videoTitle": "Seated Shoulder Flexor, Depressor, Retractor Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "deltoids",
      "trapezius",
      "rhomboids",
      "pectoralis major"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid shrugging shoulders.",
      "Avoid hunching forward.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Reach up",
      "Pull shoulders down",
      "Retract shoulder blades",
      "Keep chest open"
    ],
    "breathing": "Inhale to begin, exhale as you stretch deeper.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1011",
    "name": "Seated Straight Arm Twist",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Sit with knees bent, feet either flat or off the ground.",
      "Extend arms straight forward, clasping hands.",
      "Lean back slightly with a neutral spine.",
      "Rotate torso to one side, arms following movement.",
      "Return to center and repeat to opposite side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/seated-twist-straight-arm.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/seated-twist-straight-arm.mp4",
    "videoTitle": "Seated Straight Arm Twist demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "rectus abdominis",
      "transverse abdominis",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using just arms instead of rotating the torso.",
      "Avoid rounding the spine.",
      "Avoid moving too quickly or without control."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep arms straight",
      "Brace your core",
      "Rotate shoulders not just arms",
      "Don't round your lower back"
    ],
    "breathing": "Exhale as you twist, inhale returning to center.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0849",
    "name": "Seated Twist on Stability Ball",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Sit on a stability ball with feet flat, core engaged.",
      "Hold arms in front or across chest.",
      "Rotate your torso to the right, keeping hips stationary.",
      "Pause, then twist to the left.",
      "Return to center, repeat alternately."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/seated-twist-on-stability-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/seated-twist-on-stability-ball.mp4",
    "videoTitle": "Seated Twist on Stability Ball demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "rectus abdominis",
      "hip flexors"
    ],
    "equipment": [
      "Stability Ball"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid slouching.",
      "Avoid over-rotating hips.",
      "Avoid forgetting to brace core."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Sit tall",
      "Keep hips steady",
      "Rotate from the waist",
      "Engage core"
    ],
    "breathing": "Exhale during the twist, inhale as you return to center.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-seated-twist-straight-arm",
    "name": "Seated Twist Stretch (Straight Arm)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Sit upright with legs extended forward.",
      "Cross your left leg over your right if desired for more stretch.",
      "Extend your right arm straight behind you for support.",
      "Twist your torso toward your right, using the opposite arm for leverage.",
      "Hold, then repeat to the other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-seated-twist-straight-arm.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-seated-twist-straight-arm.mp4",
    "videoTitle": "Seated Twist Stretch (Straight Arm) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "erector spinae",
      "gluteus maximus"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid slouching the back.",
      "Avoid over-twisting.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back straight",
      "Twist gently",
      "Look over shoulder",
      "Breathe deeply"
    ],
    "breathing": "Breathe steadily while holding the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1587",
    "name": "Seated Wide Angle Pose Sequence",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains adductors through controlled movement."
    ],
    "instructions": [
      "Sit with legs extended wide apart.",
      "Keep knees and toes pointing upward.",
      "Sit tall and hinge forward at hips.",
      "Walk hands forward, maintaining flat back.",
      "Hold stretch or gently move side to side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-seated-wide-angle-pose-sequence.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-seated-wide-angle-pose-sequence.mp4",
    "videoTitle": "Seated Wide Angle Pose Sequence demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "adductors",
      "hamstrings",
      "erector spinae",
      "gluteus maximus"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting knees roll inward.",
      "Avoid rounding back excessively.",
      "Avoid pushing too far."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep spine long",
      "Point toes up",
      "Lead with chest",
      "Don't round lower back"
    ],
    "breathing": "Inhale to prepare, exhale as you stretch forward.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0651",
    "name": "Shoulder-Width Pull-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains lats through controlled movement."
    ],
    "instructions": [
      "Grip bar shoulder-width, palms away.",
      "Hang with arms fully extended.",
      "Pull up until chin clears the bar.",
      "Pause briefly at the top.",
      "Lower down slowly to full extension."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/pull-up-shoulder-grip.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/pull-up-shoulder-grip.mp4",
    "videoTitle": "Shoulder-Width Pull-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "lats",
      "biceps",
      "rhomboids",
      "trapezius",
      "forearms"
    ],
    "equipment": [
      "Pull-Up Bar"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid partial reps.",
      "Avoid shrugging shoulders."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lead with chest",
      "No swinging",
      "Full range of motion",
      "Elbows down and back"
    ],
    "breathing": "Exhale pulling up, inhale lowering down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0850",
    "name": "Side Bend on Stability Ball",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Position yourself sideways on a stability ball, feet braced.",
      "Place top hand behind head, other hand for balance.",
      "Lower your torso over the ball for a stretch.",
      "Contract your side to lift torso up in a side bend.",
      "Lower back down with control, repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/side-bend-on-stability-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/side-bend-on-stability-ball.mp4",
    "videoTitle": "Side Bend on Stability Ball demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "rectus abdominis",
      "quadratus lumborum"
    ],
    "equipment": [
      "Stability Ball"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid rotating torso.",
      "Avoid not stabilizing with lower arm."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips stacked",
      "Engage obliques",
      "Avoid pulling neck",
      "Slow movement"
    ],
    "breathing": "Exhale as you crunch up, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-slopes-towards-stretch",
    "name": "Side Bend Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Stand or sit tall with spine neutral.",
      "Raise right arm overhead.",
      "Slowly bend torso to the left, keeping hips steady.",
      "Hold stretch for time, feeling the pull in your side.",
      "Return to start and repeat on the other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-slopes-towards-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-slopes-towards-stretch.mp4",
    "videoTitle": "Side Bend Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "latissimus dorsi",
      "quadratus lumborum",
      "erector spinae"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid twisting trunk.",
      "Avoid tilting forward/backward.",
      "Avoid dropping shoulder."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips level",
      "Reach upward first",
      "Don’t twist",
      "Bend directly sideways"
    ],
    "breathing": "Exhale as you bend, inhale as you return to upright.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0705",
    "name": "Side Plank",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Lie on your side, elbow stacked under shoulder.",
      "Stack your feet or place one in front of the other.",
      "Raise hips up to create a straight line.",
      "Hold body in line, keeping abs and glutes engaged.",
      "Lower hips gently to finish; switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/side-bridge-side-plank.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/side-bridge-side-plank.mp4",
    "videoTitle": "Side Plank demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "gluteus medius",
      "quadratus lumborum",
      "shoulders"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting hips drop.",
      "Avoid shoulder collapsing inward.",
      "Avoid twisting upper body."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep body straight",
      "Elbow directly under shoulder",
      "Squeeze glutes",
      "Don't let hips sag"
    ],
    "breathing": "Breathe steadily throughout the hold.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0721",
    "name": "Side Wrist Pull Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains forearms through controlled movement."
    ],
    "instructions": [
      "Stand or sit tall.",
      "Extend one arm overhead or outward.",
      "Hold your wrist with the opposite hand.",
      "Pull gently toward one side.",
      "Hold, then switch sides."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-side-wrist-pull-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-side-wrist-pull-stretch.mp4",
    "videoTitle": "Side Wrist Pull Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "forearms",
      "deltoids",
      "latissimus dorsi"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling too hard.",
      "Avoid locking elbow.",
      "Avoid shrugging shoulder."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep arm straight",
      "Pull gently",
      "Relax shoulder",
      "Keep hips squared"
    ],
    "breathing": "Exhale as you stretch, inhale to reset or switch sides.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1757",
    "name": "Single Dumbbell Stiff-Leg Deadlift",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Stand upright holding a dumbbell with both hands at your thighs.",
      "Keep a slight bend in your knees and your back flat.",
      "Hinge forward at the hips, lowering the dumbbell towards the floor.",
      "Pause at the bottom while feeling a stretch in your hamstrings.",
      "Return to the upright position by driving hips forward."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/single-dumbbell-stiff-leg-deadlift.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/single-dumbbell-stiff-leg-deadlift.mp4",
    "videoTitle": "Single Dumbbell Stiff-Leg Deadlift demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "glutes",
      "lower back",
      "erector spinae"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding back.",
      "Avoid excessive knee bend.",
      "Avoid bouncing at bottom."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Hips back",
      "Flat back",
      "Feel hamstring stretch",
      "No rounding"
    ],
    "breathing": "Inhale lowering, exhale as you stand back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-single-leg-stretch-bent-knee",
    "name": "Single Leg Stretch (Bent Knee)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hip flexors through controlled movement."
    ],
    "instructions": [
      "Lie on your back with both legs bent.",
      "Grasp one knee with both hands.",
      "Pull the knee toward your chest gently.",
      "Hold the stretch, keeping your back flat.",
      "Switch sides and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-single-leg-stretch-bent-knee.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-single-leg-stretch-bent-knee.mp4",
    "videoTitle": "Single Leg Stretch (Bent Knee) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hip flexors",
      "quadriceps",
      "hamstrings",
      "glutes"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid overpulling knee.",
      "Avoid arching lower back.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep shoulders relaxed",
      "Pull gently",
      "Keep opposite foot on floor",
      "Breathe steadily"
    ],
    "breathing": "Exhale as you pull the knee in, inhale as you release.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-single-straight-leg-stretch",
    "name": "Single Straight Leg Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Lie on your back with both legs straight.",
      "Lift one leg up while keeping it straight.",
      "Hold the back of your thigh or calf gently.",
      "Pull the leg slightly toward your chest.",
      "Hold and switch legs."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-single-straight-leg-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-single-straight-leg-stretch.mp4",
    "videoTitle": "Single Straight Leg Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "calves",
      "glutes",
      "lower back"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the raised knee.",
      "Avoid lifting hips off mat.",
      "Avoid straining neck or back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep leg straight",
      "Relax neck and shoulders",
      "Point or flex foot for deeper stretch",
      "Avoid pulling too hard"
    ],
    "breathing": "Exhale as you stretch the leg, inhale as you lower it.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-sit-ups",
    "name": "Sit-Up",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie flat on your back with knees bent and feet anchored.",
      "Place hands behind your head or across your chest.",
      "Engage your core to lift your torso to a seated position.",
      "Pause at the top, then slowly lower back to the floor.",
      "Repeat for the desired number of repetitions."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/sit-ups.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/sit-ups.mp4",
    "videoTitle": "Sit-Up demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "obliques"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid jerking the neck.",
      "Avoid using momentum.",
      "Avoid feet lifting off the ground."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Avoid pulling on neck",
      "Lift chest first",
      "Engage abs throughout",
      "Control the lower"
    ],
    "breathing": "Exhale as you rise, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0738",
    "name": "Sled 45 Degree Calf Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Sit in the 45-degree sled machine and place the balls of both feet on the lower edge of the platform with your heels hanging off.",
      "Straighten your legs enough to support the sled and keep a small bend in your knees.",
      "Let your heels drop down by bending at the ankles until you feel a stretch in your calves.",
      "Press through the balls of your feet and raise your heels as high as you can.",
      "Pause briefly at the top while keeping your legs steady.",
      "Lower your heels under control back to the stretched position and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/sled-45-degree-calf-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/sled-45-degree-calf-press.mp4",
    "videoTitle": "Sled 45 Degree Calf Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "hamstrings"
    ],
    "equipment": [
      "Sled Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending and straightening the knees instead of moving only at the ankles.",
      "Avoid placing the whole foot flat on the platform so the heels cannot drop.",
      "Avoid bouncing out of the bottom instead of lowering under control.",
      "Avoid turning the toes excessively in or out during the rep."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Drive through the balls of feet",
      "Lift heels as high as possible",
      "Control the heel drop",
      "Keep knees softly bent"
    ],
    "breathing": "Inhale as you lower your heels, and exhale as you press through the balls of your feet to raise them.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0740",
    "name": "Sled 45 Degree Wide Leg Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains quadriceps through controlled movement."
    ],
    "instructions": [
      "Adjust the seat and load desired weight.",
      "Sit with your back and head against the pad, feet flat and wide on the platform.",
      "Release the safety handles and grasp the side handles.",
      "Bend your knees to lower the platform until your thighs reach 90 degrees or just past.",
      "Press through your heels to extend your legs fully, but avoid locking out the knees."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/sled-45-degree-leg-wide-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/sled-45-degree-leg-wide-press.mp4",
    "videoTitle": "Sled 45 Degree Wide Leg Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quadriceps",
      "gluteus maximus",
      "adductors",
      "hamstrings"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid allowing knees to collapse inward.",
      "Avoid rounding lower back.",
      "Avoid half reps or short range.",
      "Avoid locking knees at extension."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Push through heels",
      "Keep knees in line with toes",
      "Do not lock knees at top",
      "Maintain flat lower back"
    ],
    "breathing": "Inhale as you lower the platform, exhale as you press it back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0743",
    "name": "Sled Hack Squat",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains glutes through controlled movement."
    ],
    "instructions": [
      "Stand on the sled platform with your back against the pad and your shoulders under the pads.",
      "Place your feet about shoulder-width apart on the platform with toes turned slightly out, then grip the handles.",
      "Unlock the sled and lower yourself by bending your knees and hips until your thighs reach parallel or your deepest controlled position.",
      "Keep your full foot planted against the platform as your knees track in line with your toes.",
      "Drive through your heels and midfoot to extend your knees and hips and return the sled upward.",
      "Stop just short of locking your knees, then continue into the next repetition."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/sled-hack-squat.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/sled-hack-squat.mp4",
    "videoTitle": "Sled Hack Squat demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "glutes",
      "quadriceps",
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Sled Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid feet placed too low so the heels lift off the platform.",
      "Avoid knees collapsing inward during the lowering phase.",
      "Avoid lower back rounding or hips peeling off the pad.",
      "Avoid bouncing out of the bottom instead of pausing briefly."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep your back on pad",
      "Knees track over toes",
      "Push through whole foot",
      "Control the descent"
    ],
    "breathing": "Inhale as you lower the sled, then exhale as you press it back up.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0750",
    "name": "Smith Chair Squat",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains quads through controlled movement."
    ],
    "instructions": [
      "Set the Smith bar across your upper back and stand with your feet about shoulder-width apart, slightly in front of the bar path.",
      "Unrack the bar and brace your core with your chest up and eyes forward.",
      "Bend your knees and hips together to sit straight down under control.",
      "Lower until your thighs are about parallel to the floor or slightly below while keeping your heels down.",
      "Drive through your midfoot and heels to stand back up until your knees and hips are fully extended.",
      "Lock out tall, then repeat for the next rep."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/smith-chair-squat.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/smith-chair-squat.mp4",
    "videoTitle": "Smith Chair Squat demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quads",
      "glutes",
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Smith Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid feet set directly under the bar so the knees travel too far forward..",
      "Avoid heels lift off the floor at the bottom..",
      "Avoid knees cave inward during the ascent..",
      "Avoid lower back rounds as the hips drop.."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chest up",
      "Knees track over toes",
      "Drive through heels",
      "Brace your core"
    ],
    "breathing": "Inhale and brace before you lower, then exhale as you drive back up to standing.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1393",
    "name": "Smith Machine Calf Raise",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Set up the Smith machine bar at shoulder height.",
      "Step under the bar, position it across your upper traps, and unrack.",
      "Stand upright with feet hip to shoulder-width apart.",
      "Rise onto the balls of your feet by extending your ankles.",
      "Pause at the top, then lower your heels in a controlled manner."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/smith-calf-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/smith-calf-raise.mp4",
    "videoTitle": "Smith Machine Calf Raise demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "soleus"
    ],
    "equipment": [
      "Smith Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bouncing for momentum.",
      "Avoid partial range of motion.",
      "Avoid allowing ankles to roll outward/inward."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move only at ankles",
      "Keep legs straight (but not locked)",
      "Control the movement",
      "Pause at top"
    ],
    "breathing": "Exhale as you rise, inhale as you lower.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0752",
    "name": "Smith Machine Deadlift",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains erectors through controlled movement."
    ],
    "instructions": [
      "Position feet shoulder-width beneath the Smith bar.",
      "Grip the bar just outside your knees with both hands.",
      "Hinge hips back and lower torso, keeping chest up.",
      "Extend hips and knees to lift the bar along the guides.",
      "Lower the bar with control to the starting position."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "erectors",
      "gluteus maximus",
      "hamstrings",
      "trapezius",
      "forearms"
    ],
    "equipment": [
      "Smith Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the lower back.",
      "Avoid lifting with arms instead of legs.",
      "Avoid letting the bar drift away from body.",
      "Avoid jerky movements."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Hinge at hips",
      "Keep back flat",
      "Drive through heels",
      "Bar close to shins"
    ],
    "breathing": "Inhale as you lower the bar, exhale as you lift.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Smith+Machine+Deadlift+Exercise+proper+form+tutorial",
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0748",
    "name": "Smith Machine Leg Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains quadriceps through controlled movement."
    ],
    "instructions": [
      "Set the safety stops and load the appropriate weight.",
      "Lie under the Smith bar and position feet wider than shoulder-width on the bar.",
      "Unrack the bar by rotating your feet upward.",
      "Lower the bar slowly toward your torso until legs form roughly a 90-degree angle.",
      "Press the bar up by extending your knees and hips."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/smith-leg-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/smith-leg-press.mp4",
    "videoTitle": "Smith Machine Leg Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quadriceps",
      "gluteus maximus",
      "hamstrings",
      "adductors"
    ],
    "equipment": [
      "Smith Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid incorrect foot placement.",
      "Avoid pressing with toes only.",
      "Avoid shallow movement.",
      "Avoid letting knees cave inward."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep core braced",
      "Press evenly with both feet",
      "Full range of motion",
      "Maintain foot flatness"
    ],
    "breathing": "Inhale as you lower the bar, exhale as you press upward.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0765",
    "name": "Smith Seated Shoulder Press",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains delts through controlled movement."
    ],
    "instructions": [
      "Set a bench or seat under the Smith bar so the bar starts around shoulder height when you sit down.",
      "Sit tall with your back supported, plant your feet flat, and grip the bar just wider than shoulder width with palms forward.",
      "Unrack the bar and hold it above your upper chest with wrists stacked over elbows.",
      "Lower the bar in a straight path until it reaches about chin to shoulder level.",
      "Press the bar straight up until your arms are extended overhead.",
      "Lower the bar with control to the start position and repeat.",
      "Finish by locking out the top and rotating the bar to re-rack it on the hooks."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/smith-seated-shoulder-press.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/smith-seated-shoulder-press.mp4",
    "videoTitle": "Smith Seated Shoulder Press demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "delts",
      "triceps",
      "upper back"
    ],
    "equipment": [
      "Smith Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lowering the bar behind the head.",
      "Avoid flaring the elbows straight out to the sides.",
      "Avoid arching the lower back off the bench.",
      "Avoid letting the wrists bend back excessively."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep ribs down",
      "Press straight up",
      "Wrists stacked over elbows",
      "Feet flat and braced"
    ],
    "breathing": "Inhale as you lower the bar to shoulder level, and exhale as you press it overhead.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0777",
    "name": "Spell Caster",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet about shoulder-width apart, holding one dumbbell with both hands in front of your hips.",
      "Soften your knees and hinge slightly at your hips while keeping your chest up and back flat.",
      "Rotate your torso and lower the dumbbell toward the outside of one foot.",
      "Drive through your hips and return to the center with the dumbbell back in front of your hips.",
      "Rotate to the other side and lower the dumbbell toward the outside of the opposite foot.",
      "Continue alternating sides with controlled movement."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/spell-caster.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/spell-caster.mp4",
    "videoTitle": "Spell Caster demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "obliques",
      "lower back"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the lower back as the dumbbell lowers.",
      "Avoid bending mostly through the spine instead of hinging at the hips.",
      "Avoid letting the knees cave inward during the reach.",
      "Avoid swinging the dumbbell quickly instead of controlling each side."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Rotate through your torso",
      "Keep your back flat",
      "Bend at the hips",
      "Move with control"
    ],
    "breathing": "Inhale as you lower and rotate toward one foot, then exhale as you return to center and switch sides.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1363",
    "name": "Spine Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains spinal erectors through controlled movement."
    ],
    "instructions": [
      "Sit on floor with legs extended and feet flexed.",
      "Extend arms straight ahead at shoulder height.",
      "Inhale, then as you exhale, reach forward, articulating your spine.",
      "Stretch forward as far as comfortable, keeping legs straight.",
      "Hold and return slowly to start."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-spine-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-spine-stretch.mp4",
    "videoTitle": "Spine Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "spinal erectors",
      "latissimus dorsi",
      "hamstrings"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding shoulders excessively.",
      "Avoid forcing the stretch.",
      "Avoid bending knees."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lengthen spine",
      "Reach with fingertips",
      "Keep legs straight",
      "Relax neck"
    ],
    "breathing": "Exhale as you stretch forward, inhale as you return to start.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0353",
    "name": "Stability Ball Leg Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Lie face up on the floor, arms at your sides, heels on a stability ball.",
      "Lift hips to form a straight line from shoulders to heels.",
      "Bend knees to roll the ball toward your glutes.",
      "Pause and squeeze your hamstrings.",
      "Extend your legs to roll the ball back out."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/leg-curl-on-stability-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/leg-curl-on-stability-ball.mp4",
    "videoTitle": "Stability Ball Leg Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "glutes",
      "calves",
      "erector spinae"
    ],
    "equipment": [
      "Stability Ball"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting hips drop.",
      "Avoid rapid reps.",
      "Avoid not extending legs fully."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Hips up",
      "Control movement",
      "Don’t let hips sag",
      "Engage core"
    ],
    "breathing": "Exhale as you curl in, inhale as you extend out.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0271",
    "name": "Stability Ball Leg Elevated Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Place stability ball in front of you and sit down.",
      "Lie back and position your calves and feet on top of the ball with knees bent.",
      "Place your hands lightly behind your head or crossed on your chest.",
      "Engage your core and curl your upper body toward your knees.",
      "Pause briefly at the top, then lower back down without losing control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/crunch-legs-on-stability-ball.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/crunch-legs-on-stability-ball.mp4",
    "videoTitle": "Stability Ball Leg Elevated Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "obliques",
      "hip flexors"
    ],
    "equipment": [
      "Stability Ball"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum instead of muscle.",
      "Avoid straining the neck.",
      "Avoid letting the ball roll away.",
      "Avoid arching the lower back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep lower back pressed to floor",
      "Do not pull with your neck",
      "Control the movement",
      "Exhale on lift"
    ],
    "breathing": "Exhale as you crunch up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-stairs-calf-stretch",
    "name": "Stairs Calf Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Stand with the balls of your feet on a step or stair.",
      "Support yourself with a railing, wall, or sturdy object.",
      "Lower your heels slowly below the step to feel a stretch in your calves.",
      "Hold the stretch for 15-30 seconds.",
      "Raise heels back up and repeat as desired."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-stairs-calf-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-stairs-calf-stretch.mp4",
    "videoTitle": "Stairs Calf Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "achilles tendon"
    ],
    "equipment": [
      "Stairs"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting heels drop too fast.",
      "Avoid rounding your back.",
      "Avoid bouncing during stretch."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep knees straight but not locked",
      "Lower heels gradually",
      "Engage core for balance",
      "Avoid bouncing"
    ],
    "breathing": "Exhale as you lower into the stretch, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-adductor-stretch",
    "name": "Standing Adductor Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains adductors through controlled movement."
    ],
    "instructions": [
      "Stand wide with feet apart.",
      "Shift weight to one leg, bending at the knee.",
      "Keep the opposite leg straight and toes forward.",
      "Lean gently toward the bent knee for a deep inner thigh stretch.",
      "Hold, then switch to the other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-adductor-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-adductor-stretch.mp4",
    "videoTitle": "Standing Adductor Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "adductors",
      "hamstrings",
      "gluteus maximus"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting the heel lift.",
      "Avoid twisting hips.",
      "Avoid bending forward at the waist."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep both heels on floor",
      "Maintain upright torso",
      "Do not bounce",
      "Stretch slowly"
    ],
    "breathing": "Breathe deeply and steadily while holding the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-standing-back-rotation-stretch",
    "name": "Standing Back Rotation Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Stand tall with feet shoulder-width apart.",
      "Extend arms at shoulder height or place hands on hips.",
      "Rotate torso gently to one side without moving hips.",
      "Hold stretch for desired time.",
      "Return to center and repeat on other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-standing-back-rotation-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-standing-back-rotation-stretch.mp4",
    "videoTitle": "Standing Back Rotation Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "erector spinae",
      "latissimus dorsi"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid over-rotating.",
      "Avoid letting hips twist.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips facing forward",
      "Rotate gently",
      "Elongate spine",
      "Don’t force stretch"
    ],
    "breathing": "Exhale as you twist, inhale as you return to center.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-standing-bench-calf-stretch",
    "name": "Standing Bench Calf Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains calves through controlled movement."
    ],
    "instructions": [
      "Stand in front of a bench or sturdy surface.",
      "Place the ball of one foot onto the edge, keeping heel on the floor.",
      "Lean your body forward while keeping your knee straight.",
      "Hold the stretch for 15-30 seconds.",
      "Switch legs and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-standing-bench-calf-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-standing-bench-calf-stretch.mp4",
    "videoTitle": "Standing Bench Calf Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "calves",
      "soleus"
    ],
    "equipment": [
      "Bench"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending the knee too much.",
      "Avoid letting the foot roll inward or outward.",
      "Avoid forcing the stretch."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep knee straight",
      "Lean from the hips",
      "Maintain upright posture",
      "Feel stretch in calf, not ankle"
    ],
    "breathing": "Exhale as you relax into the stretch, inhale as you ease off.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-1511",
    "name": "Standing Hamstring Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hamstrings through controlled movement."
    ],
    "instructions": [
      "Stand up straight with feet hip-width apart.",
      "Keep knees soft, and hinge forward at the hips.",
      "Lower your torso toward your legs while reaching for your toes.",
      "Stop when you feel a gentle stretch in your hamstrings.",
      "Hold for the desired duration, then return to standing."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-hamstring-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-hamstring-stretch.mp4",
    "videoTitle": "Standing Hamstring Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hamstrings",
      "glutes",
      "calves"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding the back.",
      "Avoid locking out the knees.",
      "Avoid forcing the stretch."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back straight",
      "Hinge from hips",
      "Avoid locking knees",
      "Don't bounce"
    ],
    "breathing": "Exhale as you hinge forward, inhale as you return upright.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-ceiling-look-stretch",
    "name": "Standing Hip Flexor and Abdominal Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hip flexors through controlled movement."
    ],
    "instructions": [
      "Stand upright with feet shoulder-width apart.",
      "Lift arms overhead, palms facing forward.",
      "Arch back gently, lifting chest and looking upward.",
      "Shift hips forward slightly to increase hip flexor stretch.",
      "Hold and breathe for desired duration."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-ceiling-look-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-ceiling-look-stretch.mp4",
    "videoTitle": "Standing Hip Flexor and Abdominal Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hip flexors",
      "abdominals",
      "quadriceps"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid overarching lower back.",
      "Avoid locking knees.",
      "Avoid failing to engage core."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Engage glutes",
      "Stretch upwards before leaning back",
      "Don’t force neck back",
      "Keep knees soft"
    ],
    "breathing": "Inhale before arching; exhale as you hold the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0484",
    "name": "Standing Knee Raise Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains hip flexors through controlled movement."
    ],
    "instructions": [
      "Stand tall with feet together.",
      "Lift one knee toward your chest.",
      "Grasp your knee with both hands.",
      "Pull the knee gently toward your chest, feeling the stretch.",
      "Hold, then lower and repeat on the opposite leg."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-knee-raise.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-knee-raise.mp4",
    "videoTitle": "Standing Knee Raise Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "hip flexors",
      "glutes",
      "hamstrings",
      "quadriceps"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rounding shoulders.",
      "Avoid pulling too forcefully.",
      "Avoid losing balance."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep torso upright",
      "Engage core",
      "Use arms to pull knee gently",
      "Do not lean back"
    ],
    "breathing": "Exhale as you pull the knee up, inhale as you release.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0794",
    "name": "Standing Lateral Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Stand upright, feet hip-width apart.",
      "Raise one arm overhead, keeping it straight.",
      "Place other hand on hip or let it hang at side.",
      "Gently lean to the opposite side, keeping hips square.",
      "Hold, then return to center and repeat on the other side."
    ],
    "imageUrl": null,
    "videoUrl": null,
    "videoTitle": "Search for instructional videos",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "latissimus dorsi",
      "intercostals"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rotating torso.",
      "Avoid bending forward or backwards.",
      "Avoid not keeping arm straight."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Reach tall, then over",
      "Keep both feet grounded",
      "Hips facing forward",
      "Breathe into stretch"
    ],
    "breathing": "Inhale to lengthen, exhale as you lean into the stretch.",
    "videoSearchUrl": "https://www.youtube.com/results?search_query=Standing+Lateral+Stretch+Exercise+proper+form+tutorial",
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-standing-reach-up-back-rotation-stretch",
    "name": "Standing Reach Up Back Rotation Stretch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains pectorals through controlled movement."
    ],
    "instructions": [
      "Stand tall with feet shoulder-width apart.",
      "Raise both arms overhead.",
      "Gently arch your upper back and chest.",
      "Rotate your torso to one side while maintaining the stretch.",
      "Return to center, then rotate to the other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-standing-reach-up-back-rotation-stretch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-standing-reach-up-back-rotation-stretch.mp4",
    "videoTitle": "Standing Reach Up Back Rotation Stretch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "pectorals",
      "deltoids",
      "latissimus dorsi",
      "trapezius"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid overarching the lower back.",
      "Avoid not fully extending arms.",
      "Avoid twisting too abruptly."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep core engaged",
      "Avoid hyperextending lower back",
      "Reach up and out",
      "Move smoothly"
    ],
    "breathing": "Inhale before reaching up; exhale as you rotate and stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-stretching-standing-side-bend-bent-arm",
    "name": "Standing Side Bend Stretch (Bent Arm)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Stand with feet shoulder-width apart.",
      "Raise one arm overhead, bending the elbow comfortably.",
      "Lean sideways away from the raised arm to stretch the side of your torso.",
      "Hold the stretch for 15-30 seconds.",
      "Switch sides and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-standing-side-bend-bent-arm.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-standing-side-bend-bent-arm.mp4",
    "videoTitle": "Standing Side Bend Stretch (Bent Arm) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "latissimus dorsi",
      "serratus anterior"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid rotating the torso.",
      "Avoid overextending.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep hips square",
      "Bend without twisting",
      "Stretch through the side",
      "Breathe steadily"
    ],
    "breathing": "Breathe deeply throughout the stretch.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0796",
    "name": "Standing Wheel Rollout",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Advanced",
    "duration": 5,
    "benefits": [
      "Trains abdominals through controlled movement."
    ],
    "instructions": [
      "Stand with feet shoulder-width apart and hold the ab wheel.",
      "Bend forward and place the wheel on the floor in front of your feet.",
      "Roll the wheel forward, extending your arms and torso while keeping your core tight.",
      "Lower your body until you're just above the floor, maintaining a straight line from head to heels.",
      "Reverse the motion by pulling the wheel back toward your feet, returning to the start."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-standing-wheel-rollout.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-standing-wheel-rollout.mp4",
    "videoTitle": "Standing Wheel Rollout demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abdominals",
      "latissimus dorsi",
      "pectoralis major",
      "deltoids"
    ],
    "equipment": [
      "Ab Wheel"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting lower back arch excessively.",
      "Avoid collapsing hips.",
      "Avoid bending elbows during rollout."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Engage core strongly",
      "Do not let hips sag",
      "Keep arms straight",
      "Move slowly and with control"
    ],
    "breathing": "Inhale as you roll out, exhale as you pull back in.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-2138",
    "name": "Stationary Bike",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains cardiovascular system through controlled movement."
    ],
    "instructions": [
      "Set seat and handlebar to appropriate heights.",
      "Sit upright and grip the handlebars lightly.",
      "Place feet securely on the pedals.",
      "Begin pedaling at a comfortable resistance and pace.",
      "Continue for your intended duration, maintaining good form."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stationary-bike.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stationary-bike.mp4",
    "videoTitle": "Stationary Bike demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "cardiovascular system",
      "quadriceps",
      "hamstrings",
      "gluteus maximus",
      "calves"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid slouching forward.",
      "Avoid bouncing in the seat.",
      "Avoid pedaling with toes only.",
      "Avoid setting seat too low/high."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep back straight",
      "Drive through full pedal stroke",
      "Relax shoulders",
      "Maintain steady breathing"
    ],
    "breathing": "Breathe evenly and deeply throughout the session.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-drv-crunch-straight-leg-up",
    "name": "Straight-Leg Up Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie on back, legs straight up, feet flexed.",
      "Place arms beside you or hands behind head.",
      "Engage core, lift head and shoulders toward legs.",
      "Pause at top, exhale.",
      "Lower down with control."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/crunch-straight-leg-up.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/crunch-straight-leg-up.mp4",
    "videoTitle": "Straight-Leg Up Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "obliques",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid jerking up.",
      "Avoid using momentum.",
      "Avoid flaring elbows."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Chin tucked",
      "Reach toward ceiling",
      "Don't strain neck",
      "Slow movement"
    ],
    "breathing": "Exhale as you crunch up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0350",
    "name": "Supine Dumbbell Biceps Curl",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains biceps through controlled movement."
    ],
    "instructions": [
      "Lie flat on your back holding dumbbells at your sides, arms fully extended.",
      "Keep palms facing forward (supinated grip).",
      "Curl the dumbbells up toward your shoulders, elbows stationary.",
      "Squeeze your biceps at the top.",
      "Lower the weights slowly to the start position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/lying-supine-dumbbell-curl.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/lying-supine-dumbbell-curl.mp4",
    "videoTitle": "Supine Dumbbell Biceps Curl demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "biceps",
      "brachialis",
      "forearms"
    ],
    "equipment": [
      "Dumbbell"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid lifting shoulders off bench.",
      "Avoid swinging arms.",
      "Avoid partial range."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Upper arms still",
      "Don’t arch back",
      "Full stretch at bottom",
      "Slow negative"
    ],
    "breathing": "Exhale as you curl up, inhale as you lower down.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-treadmill-running",
    "name": "Treadmill Running",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains cardiovascular system through controlled movement."
    ],
    "instructions": [
      "Step onto the treadmill and position feet on the sides.",
      "Select preferred speed and incline.",
      "Begin running, holding onto the handrails if necessary for balance.",
      "Focus on smooth strides and upright posture.",
      "Cool down by gradually reducing speed before stopping."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/treadmill-running.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/treadmill-running.mp4",
    "videoTitle": "Treadmill Running demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "cardiovascular system",
      "quadriceps",
      "hamstrings",
      "calves",
      "glutes"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid holding handrails too long.",
      "Avoid slouching.",
      "Avoid overstriding.",
      "Avoid staring down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep posture upright",
      "Land softly",
      "Don't overstride",
      "Use arm swing for balance"
    ],
    "breathing": "Inhale through nose, exhale through mouth in rhythm with strides.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0985",
    "name": "Twisting Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Lie on your back with knees bent and feet flat.",
      "Place hands lightly behind your head.",
      "Crunch up, twisting your torso to bring one shoulder toward the opposite knee.",
      "Return to start and repeat to the other side.",
      "Alternate sides for each repetition."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/twisting-crunch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/twisting-crunch.mp4",
    "videoTitle": "Twisting Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "rectus abdominis",
      "hip flexors"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid pulling on the head/neck.",
      "Avoid not rotating enough.",
      "Avoid lifting lower back."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Twist from the torso",
      "Elbow toward knee",
      "Avoid pulling neck",
      "Keep lower back down"
    ],
    "breathing": "Exhale as you crunch and twist, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0826",
    "name": "Vertical Leg Raise (on parallel bars)",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains abs through controlled movement."
    ],
    "instructions": [
      "Support yourself on the parallel bars with straight arms and your legs hanging together.",
      "Pull your shoulders down and brace your midsection to stop your body from swinging.",
      "Keep your knees straight and lift your legs forward in front of you.",
      "Raise your legs until they reach hip height or slightly higher.",
      "Pause briefly at the top without leaning back.",
      "Lower your legs with control to the start and reset before the next repetition."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/vertical-leg-raise-on-parallel-bars.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/vertical-leg-raise-on-parallel-bars.mp4",
    "videoTitle": "Vertical Leg Raise (on parallel bars) demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "abs",
      "hip flexors"
    ],
    "equipment": [
      "Parallel Bars"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid swinging the torso to start each rep.",
      "Avoid bending the knees as the legs rise.",
      "Avoid shrugging the shoulders up toward the ears.",
      "Avoid dropping the legs quickly on the way down."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep legs straight",
      "Brace and stop the swing",
      "Lift with control",
      "Shoulders down"
    ],
    "breathing": "Exhale as you lift your legs, then inhale as you lower them back to the start.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-drv-walk-wave-machine",
    "name": "Walk Wave Machine",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains cardiovascular system through controlled movement."
    ],
    "instructions": [
      "Step onto the machine and position feet on pedals.",
      "Grip handles for stability.",
      "Initiate movement by pushing one leg outward while the other follows.",
      "Maintain a rhythmic, lateral gliding motion.",
      "Continue for the desired time or intensity."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/walk-wave-machine.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/walk-wave-machine.mp4",
    "videoTitle": "Walk Wave Machine demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "cardiovascular system",
      "glutes",
      "quadriceps",
      "hamstrings",
      "hip abductors",
      "calves"
    ],
    "equipment": [
      "Leverage Machine"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid leaning forward.",
      "Avoid letting knees cave in.",
      "Avoid jerky movements."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Maintain upright posture",
      "Engage glutes",
      "Move laterally",
      "Use smooth, controlled motion"
    ],
    "breathing": "Keep breath steady and controlled throughout.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-0832",
    "name": "Weighted Leg Extension Crunch",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains rectus abdominis through controlled movement."
    ],
    "instructions": [
      "Lie flat on your back with knees bent, holding a weight across your chest.",
      "Lift your legs to tabletop position (knees over hips, 90-degree bend).",
      "Simultaneously extend your legs outward and crunch your upper body up.",
      "Pause briefly at peak contraction.",
      "Return arms and legs to the starting position."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/weighted-leg-extension-crunch.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/weighted-leg-extension-crunch.mp4",
    "videoTitle": "Weighted Leg Extension Crunch demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "rectus abdominis",
      "hip flexors",
      "obliques"
    ],
    "equipment": [
      "Weighted"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid using momentum.",
      "Avoid letting lower back arch.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep core braced",
      "Don't arch lower back",
      "Control leg extension",
      "Crunch chest up"
    ],
    "breathing": "Exhale as you crunch and extend, inhale as you return.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0846",
    "name": "Weighted Lying Twist",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Intermediate",
    "duration": 5,
    "benefits": [
      "Trains obliques through controlled movement."
    ],
    "instructions": [
      "Lie on your back with arms outstretched for support.",
      "Hold a weight between your feet (or over chest).",
      "Lift your legs up to a 90-degree angle.",
      "Slowly rotate your legs to one side, keeping shoulders down.",
      "Return to center and repeat on the other side."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/weighted-lying-twist.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/weighted-lying-twist.mp4",
    "videoTitle": "Weighted Lying Twist demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "obliques",
      "rectus abdominis",
      "hip flexors"
    ],
    "equipment": [
      "Weighted"
    ],
    "intensity": "Moderate",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid letting shoulders lift.",
      "Avoid using momentum.",
      "Avoid dropping legs too low."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Keep shoulders grounded",
      "Move slowly and controlled",
      "Engage obliques",
      "Don’t swing legs"
    ],
    "breathing": "Exhale as you twist, inhale as you return to center.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": false
  },
  {
    "id": "exercise-0851",
    "name": "Weighted Sissy Squat",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Advanced",
    "duration": 5,
    "benefits": [
      "Trains quads through controlled movement."
    ],
    "instructions": [
      "Stand tall with your feet about hip-width apart and hold the weight securely in front of your chest or across your upper back.",
      "Rise onto the balls of your feet and brace your midsection.",
      "Lean your torso back in one straight line from knees to shoulders as your knees travel forward.",
      "Lower under control by bending your knees until you feel a strong stretch through the front of your thighs.",
      "Drive through the balls of your feet and straighten your knees to return to the start.",
      "Finish tall and reset your balance before the next repetition."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/weighted-sissy-squat.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/weighted-sissy-squat.mp4",
    "videoTitle": "Weighted Sissy Squat demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "quads",
      "glutes",
      "hamstrings",
      "calves"
    ],
    "equipment": [
      "Weighted"
    ],
    "intensity": "High",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid bending forward at the hips during the descent.",
      "Avoid dropping the heels and shifting weight backward.",
      "Avoid letting the knees cave inward.",
      "Avoid lowering too fast and bouncing out of the bottom."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Lean back as one piece",
      "Keep hips extended",
      "Drive knees forward",
      "Stay on your toes"
    ],
    "breathing": "Inhale as you lower under control, then exhale as you drive back up to the starting position.",
    "videoSearchUrl": null,
    "requiresEquipment": true,
    "requiresSupervision": true
  },
  {
    "id": "exercise-1428",
    "name": "Wrist Circles",
    "sanskritName": "",
    "category": "Exercise",
    "difficulty": "Beginner",
    "duration": 5,
    "benefits": [
      "Trains forearms through controlled movement."
    ],
    "instructions": [
      "Extend arms out in front or to sides.",
      "Make fists or keep hands open.",
      "Slowly rotate wrists in circular motions.",
      "Perform several circles in one direction.",
      "Switch direction and repeat."
    ],
    "imageUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-posters/female/stretching-wrist-circles.jpg",
    "videoUrl": "https://pub-585d42eb1aa64a67aedf483ec328d3fe.r2.dev/exercise-videos/female/stretching-wrist-circles.mp4",
    "videoTitle": "Wrist Circles demonstration",
    "videoType": "mp4",
    "videoVerified": false,
    "targetAreas": [
      "forearms"
    ],
    "equipment": [
      "None"
    ],
    "intensity": "Low",
    "recovery": false,
    "precautions": [
      "Use a comfortable range and appropriate resistance. Stop if pain or dizziness occurs.",
      "Avoid moving arms instead of wrists.",
      "Avoid rushing motions.",
      "Avoid holding breath."
    ],
    "easierAlternative": null,
    "harderAlternative": null,
    "formCues": [
      "Move slowly",
      "Full range of motion",
      "Stay relaxed",
      "Breathe steadily"
    ],
    "breathing": "Breathe evenly throughout the movement.",
    "videoSearchUrl": null,
    "requiresEquipment": false,
    "requiresSupervision": false
  }
];

export const activityCategories = ["Yoga", "Exercise"];

export const difficultyLevels = ["Beginner", "Intermediate", "Advanced"];

export const intensityLevels = ["Low", "Moderate", "High"];

// Duration ranges in minutes
export const activityDurations = {
  short: { min: 1, max: 5, label: "Quick (1-5 min)" },
  medium: { min: 6, max: 15, label: "Medium (6-15 min)" },
  long: { min: 16, max: 30, label: "Long (16-30 min)" },
};

// Helpers for the daily recommendation system
export const getActivityById = (id) =>
  wellnessActivities.find((activity) => activity.id === id) || null;

export const getRecoveryActivities = () =>
  wellnessActivities.filter((activity) => activity.recovery);
