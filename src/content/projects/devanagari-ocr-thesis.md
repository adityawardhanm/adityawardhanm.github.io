---
title: "Transformer-Based Efficient Devanagari OCR"
summary: "Bachelor's thesis: a transformer-based OCR architecture for Devanagari script, achieving a 0.024 character error rate."
date: 2025-04-16
tags: ["Individual work", "Bachelor's", "AI", "Computer Vision", "NLP"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/devanagari-ocr-thesis.png"
pdf: "/pdfs/devanagari-ocr-thesis.pdf"
featured: true
---

## Overview

Bachelor's final-year capstone (Project Phase I & II, Karnavati University, supervised by Dr. Manivel Kandasamy). Optical Character Recognition for Indic scripts, particularly Devanagari, is typically developed bundled in with many other Indian languages, resulting in poor nuance and generalization. This thesis proposes a modular transformer-based OCR architecture built specifically for Devanagari, aiming for high accuracy without sacrificing adaptability to other scripts.

## Details

- Combines a DeiT (Data-efficient Image Transformer) vision encoder with an XLM-RoBERTa decoder for the recognition pipeline
- Trained on a synthetic image dataset generated in-house, varying font, color, and character class to improve robustness

![Synthetic Devanagari training sample, class 1](/media/devanagari-ocr-thesis/Sample_Class1.jpeg)
![Synthetic Devanagari training sample, class 2](/media/devanagari-ocr-thesis/Sample_Class2.jpeg)
![Synthetic Devanagari training sample, class 3](/media/devanagari-ocr-thesis/Sample_Class3.jpeg)

*Synthetic training samples spanning varied fonts and character classes used to train the OCR pipeline*

- Achieves a Character Error Rate (CER) of 0.024 and Word Error Rate (WER) of 0.061 on the synthetic test set
- Evaluated per-class and per-font to identify where recognition degrades (e.g. specific glyph classes or font styles)
- Architecture's modularity is argued to generalize beyond Devanagari to other scripts with minimal changes

## Review 

This is a defining project for me, as I turned it in for my Bachelor's Dissertation. The idea came to me when I was working as a software intern at eProcurement Technologies Ltd, which was a company that dealt with national and international tenders for everything from screws to bridges. In an effort to enhance their search engine for better results, they started using A.I. to scan the PDFs and documents they received. But the problem they faced was that the system required a computer vision module for PDFs that were non-extractable, or for images in different formats. In that internship, I ended up building an OCR system with PaddleOCR paired with Microsoft's Table Transformer. The reason these two models were chosen was that, while being lightweight, they had significantly better performance on images with low DPI.

However, after finishing my internship, I ended up realising that I could build a custom model specifically for the Devanagari script, which is a fairly difficult script to perform OCR on. I ended up combining my NLP and computer vision expertise and built a combination model that used efficient transformers to extract text out of the image. This also gave me a better understanding of how to custom-train a model, and ended up leading me to start my pursuit of a Master's degree, where I could deploy real-life solutions built using A.I.