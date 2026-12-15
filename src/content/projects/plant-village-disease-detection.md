---
title: "Plant Village Disease Detection"
summary: "Transfer learning with ConvNeXtV2 and ViT, tuned via the LION optimizer, for plant disease detection on the PlantVillage dataset."
date: 2024-06-01
tags: ["Individual work", "Bachelor's", "AI", "Computer Vision"]
contributors: ["Adityawardhan Mishra","Manivel Kandasamy","Vansh Tiwari", "Arpit Sharma", "Rohan Patil", "Vedant Dwivedi"]
thumbnail: "/thumbnails/plant-village-disease-detection.png"
pdf: "/pdfs/plant-village-disease-detection-paper.pdf"
featured: true
---

## Overview

An extracurricular research collaboration, not tied to any coursework module. Published study (Journal of Electrical Systems, 2024) evaluating transfer learning for early plant disease detection on the PlantVillage dataset (54,305 images across 38 disease classes). Compares two transfer learning backbones — ConvNeXtV2 and Vision Transformer (ViT) — each fine-tuned with two optimizers, AdamW and the newer LION (Evolved Sign Momentum) optimizer, to evaluate which model/optimizer combination best supports fast, accurate disease identification for agricultural use.

## Details

- Dataset augmented with Color Jitter, Random Rotation, and Random Vertical Flip to improve class balance and model robustness (e.g. minority classes like Cedar Apple Rust roughly doubled from 275 to 550 images)
- ConvNeXtV2 backbone: 4-stage, 36-layer architecture using Global Response Normalization (GRN), GeLU activations, and Adaptive Residual Drop Path, pretrained via the FCMAE framework and fine-tuned on ImageNet-1K
- ViT backbone: splits each image into fixed-size patches, linearly embeds them with position embeddings, and uses self-attention to capture long-range dependencies that CNNs typically miss

![Grid of sample leaf images from the PlantVillage dataset, labeled by disease class](/media/plant-village-disease-detection/plant_village-1.0.2.png)

*Sample leaf images from the PlantVillage dataset, spanning healthy and diseased classes across multiple crop species*

- LION optimizer compared against AdamW: stores only the gradient's sign/moving average (lower memory footprint than AdamW) while matching or exceeding its accuracy with less computational overhead
- Best result: 99.48% accuracy, achieved by the transformer-based ViT model tuned with the LION optimizer — the study concludes transformer-based architectures combined with LION are the most effective configuration for this task


## Review

I worked on this project for a long time, starting in early 2023 and finishing in mid 2024. Initially, it was only me handling the machine learning side of things, and later Vansh Tiwari and Arpit Sharma joined me. While initially we were planning on using GCP for training the model, we eventually shifted to using my Asus TUF because of cost issues (what can I say, we didn't have funding).

This project often feels very unimpressive to me these days, but it's the reason I know A.I. so thoroughly now. Most of the codebase was programmed by our team, and while we weren't researching on the frontier, that didn't stop us from using things such as the LION optimizer, which had only come out a year prior, and performing a series of experiments with different data augmentations, epochs, and settings altogether to understand the correlation between different hyperparameters.

This project also made me into a computer vision fiend, and from the beginning till the end, I think I learnt every single model that was present on the Keras website at that time, and once that was done, I started going through Hugging Face's `transformers` library.

This project also motivated me to pursue a Master's program, cause I wanted to learn more about this field. 