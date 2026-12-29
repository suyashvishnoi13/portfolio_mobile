// Project information used by both the gallery cards and detailed exhibits.
export const projects = [
  {
    id: 'metrogo',
    name: 'MetroGo Studio',
    summary: 'Delhi NCR metro journey planner and interactive 3D train simulator covering 231 stations across 9 corridors.',
    stack: 'React · Vite · Flask · Dijkstra · Three.js · WebSocket',
    repo: 'metro_go_project',
    demo: 'https://metro-go-project.onrender.com/',
    details: 'A full-stack engineering project that combines graph-based metro routing with an interactive journey visualization. The route planner supports separately modeled Blue and Green Line branches and treats the transit network as an illustrative dataset, not a live passenger-information service.',
    highlights: [
      'Line-aware Dijkstra routing over (station, incoming line) states supports fastest estimated journey, minimum interchanges and minimum stops.',
      'Displays interchange instructions, grouped route legs and estimated elapsed time at every station.',
      'Three.js renders a local 3D city, elevated tracks, stations and a procedural three-car train, with orbit, pan, zoom and follow cameras.',
      'Play, pause, seek and change simulation speed; instanced geometry and a 2D fallback improve accessibility and performance.'
    ]
  },
  {
    id: 'clearcount',
    name: 'ClearCount',
    summary: 'Clinical document OCR and query assistant built for the Aisprx hackathon.',
    stack: 'Python · Streamlit · EasyOCR · Tesseract · SQLite · RAG',
    repo: 'ClearCount',
    demo: 'https://clearcount.onrender.com',
    demoLabel: 'Live preview',
    video: 'https://youtu.be/0I9V3hE1P6s',
    details: 'Extracts structured information from uploaded clinical documents and makes it easier to review and query the extracted text. The project is a prototype for patient document OCR and query, rather than a diagnostic tool.',
    highlights: [
      'Accepts PDF and image documents and extracts patient name, age, diagnosis and medication information through OCR and entity extraction.',
      'Flags missing information using rule-based validation and presents document previews and dashboard counts.',
      'Supports a lightweight retrieval-based question interface grounded in extracted document content.',
      'SQLite caching and command-line demo modes support repeated document processing. The deployed link is a static project preview; the repository contains the runnable prototype.'
    ]
  },
  {
    id: 'winterrescue',
    name: 'WinterRescue AI',
    summary: 'Emergency relief coordination platform that prioritizes requests, allocates shelter resources and optimizes volunteer routes.',
    stack: 'React · FastAPI · SQLite · AWS Strands Agents SDK · Ollama · OR-Tools · Leaflet',
    repo: 'WinterRescue-AI',
    details: 'Built for WeMakeDevs Winter Hacks 2026, this web application coordinates emergency requests, shelters, NGOs and volunteers through dedicated dashboards and a simulation environment.',
    highlights: [
      'Uses a priority heap to rank emergency requests and min-cost max-flow to allocate resources while respecting capacity constraints.',
      'Optimizes volunteer assignments and routes using Google OR-Tools and visualizes operations with Leaflet and OpenStreetMap.',
      'Tracks shelter capacity and relief inventory, with a multilingual assistant powered by an agent-based workflow.',
      'Includes a simulation for 500 requests, 20 shelters and 50 volunteers to demonstrate the allocation workflow under load.'
    ]
  },
  {
    id: 'desi-scribe',
    name: 'Desi-Scribe (PosterGen)',
    summary: 'Multimodal AI marketing assistant for multilingual business content and branded advertising posters.',
    stack: 'React · Flask · Firebase · BLIP · Qwen 2.5 72B · FLUX.1 Schnell · FAISS · AWS EC2',
    repo: 'poster_generation',
    demo: 'https://postergeneration.netlify.app/',
    details: 'A full-stack generative AI application for small businesses. It turns uploaded images and business information into captions, brand names, slogans and visual marketing content using a retrieval-augmented generation pipeline.',
    highlights: [
      'BLIP generates image captions; Qwen 2.5 72B Instruct produces business names, slogans and marketing copy grounded in retrieved context.',
      'FAISS-based retrieval and embedding caching reduce redundant processing in the AI workflow.',
      'FLUX.1 Schnell generates square and story-format posters with optional logo placement; multilingual text-to-speech supports spoken content.',
      'Flask REST APIs connect the React frontend to the AI pipeline. Firebase provides authentication and Firestore storage; the backend uses AWS EC2.'
    ]
  },
  {
    id: 'deepfake',
    name: 'Deepfake Image and Video Detection',
    summary: 'AI-powered authenticity analysis for uploaded images and video frames.',
    stack: 'React · FastAPI · PyTorch · EfficientNet-B0 · OpenCV',
    repo: 'deepfake-image-and-video-detection',
    demo: 'https://deepfakeimageandvideodetection.netlify.app/',
    details: 'A computer vision project that analyzes media for potential manipulation. EfficientNet-B0 is the image classification backbone, while video analysis samples frames with OpenCV and evaluates their authenticity.',
    highlights: [
      'PyTorch handles image preprocessing, training and model inference using EfficientNet-B0.',
      'FastAPI exposes prediction endpoints for image and video uploads and returns authenticity scores.',
      'OpenCV frame extraction enables frame-level analysis and the React interface presents prediction results.',
      'Previously reported image-model test metrics: 75.11% accuracy and 0.849 ROC-AUC.'
    ]
  },
  {
    id: 'code-clone',
    name: 'Code Clone Detection / AI Code Intelligence',
    summary: 'Hybrid code similarity analysis using CodeBERT and complementary detection techniques; published at IC3 2026.',
    stack: 'Python · PyTorch · CodeBERT · Hugging Face Transformers · NLP',
    repo: 'code-clone-detector',
    demo: 'https://ai-code-intelligence-platform.vercel.app/',
    details: 'Identifies code fragments with semantic similarities beyond exact textual matching. The work combines transformer-based code representations with complementary analysis techniques and is associated with the published paper “Hybrid Code Clone Detection using Multi-Technique Analysis” at IC3 2026.',
    highlights: [
      'Fine-tunes CodeBERT on C++ code samples to capture semantic similarity between code fragments.',
      'Combines multiple detection techniques to reduce false positives in clone identification.',
      'The hybrid approach achieved a reported 91% accuracy; this is distinct from the individual CodeBERT baseline.',
      'Caching reduces repeated computation by a reported 40%.'
    ]
  },
  {
    id: 'trafficvision',
    name: 'TrafficVision AI',
    summary: 'Computer vision traffic monitoring and violation evidence extraction, developed for Flipkart GRiD Round 2.',
    stack: 'YOLOv8 · OpenCV · EasyOCR · SQLite · Streamlit',
    repo: 'flipkartgridproject',
    details: 'A traffic violation detection prototype that combines object detection and optical character recognition to identify unsafe riding behavior and extract vehicle registration data.',
    highlights: [
      'YOLOv8 detects vehicles, riders and helmet violations, including triple riding.',
      'EasyOCR reads vehicle registration numbers from detected license plates.',
      'SQLite stores violation records and evidence, while Streamlit provides an interactive analytics dashboard.'
    ]
  },
  {
    id: 'dashboard',
    name: 'Project Dashboard',
    summary: 'Kanban workflows, live metrics and bidirectional GitHub issue synchronization.',
    stack: 'React · Flask · SQLAlchemy · SQLite',
    repo: 'dashborad-task-management',
    details: 'Organizes tasks across projects in a Kanban board with priority filters and live metrics.',
    highlights: [
      'Flask and SQLAlchemy persist workflow data in SQLite.',
      'GitHub OAuth and REST APIs synchronize issues and status changes in both directions.'
    ]
  },
  {
    id: 'speech',
    name: 'Speech Translator',
    summary: 'A multilingual speech translation application.',
    stack: 'Python · Flask · mBART',
    repo: 'realtime-voice-translation',
    details: 'Provides multilingual speech translation through a Python backend.',
    highlights: [
      'Transformer-based mBART translation converts text between supported languages.',
      'Flask REST APIs connect the translation workflow to the application interface.'
    ]
  },
  {
    id: 'image-forgery',
    name: 'Image Forgery Detection',
    summary: 'Deep learning for digital image manipulation detection.',
    stack: 'ResNet · PyTorch · Streamlit',
    repo: 'image_detection',
    details: 'Uses a ResNet-based deep learning approach to identify potentially manipulated images.',
    highlights: [
      'PyTorch handles model inference and image classification.',
      'A Streamlit interface makes the detection workflow accessible to users.'
    ]
  }
];
