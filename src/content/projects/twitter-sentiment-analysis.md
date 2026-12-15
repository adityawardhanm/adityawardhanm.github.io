---
title: "Multi-Class Sentiment Analysis of Twitter Tweets"
summary: "BERT-based transfer learning model classifying tweet emotion, trained on GCP Dataproc for faster epoch training."
date: 2023-05-01
tags: ["Coursework", "Bachelor's", "AI", "NLP"]
contributors: ["Adityawardhan Mishra"]
thumbnail: "/thumbnails/twitter-sentiment-analysis.png"
pdf: "/pdfs/twitter-sentiment-analysis.pdf"
featured: false
---

## Overview

Coursework project for Semester 4's "Machine Learning and Deep Learning Techniques" module. A multi-class sentiment/emotion classification model for tweets, using transfer learning with BERT (Bidirectional Encoder Representations from Transformers). Trained on the SMILE Twitter Emotion Dataset (3,085 tweets across multiple emotion categories), with training accelerated using Google Cloud Platform's Dataproc and Cloud Storage.

![Single-sentence BERT classifier architecture](/media/twitter-sentiment-analysis/BERT.png)

*BERT encodes the full token sequence bidirectionally; the pooled `[CLS]` output feeds a classifier head to predict the sentiment class*

## Details

- PyTorch model built on Hugging Face's `transformers` library, using BERT's tokenizer and classifier head
- BERT's bidirectional encoder reads the full sentence at once, capturing context from both directions around each word, which this project relies on over unidirectional alternatives
- Training offloaded to GCP Dataproc (e2-standard-16, 16 vCPU / 64GB memory) with data staged in Google Cloud Storage, since full epoch training was too slow locally (AMD Ryzen 3, 12GB RAM)
- Development and debugging done locally in Jupyter Notebook before running the full training job on Dataproc


## Review

This was one of the first projects I ever built with NLP and the cloud. I had a very low-tier laptop at that point, which later got replaced with an Asus TUF, so I wanted to seriously work on A.I., but my laptop ended up becoming a huge limiting factor. It had a Ryzen 3 CPU with no dedicated GPU, so when looking at solutions to build this project, I learned that Google Cloud gave $300 worth of free credits for people to try and learn GCP. I took the opportunity and built this project — which might be simple in terms of what it does (it's a BERT program to classify sentiment) — but I learned a lot about using cloud compute and storage for training and using the models.

This project remains close to my heart — it finally gave me the push to start learning A.I. more in depth, as well as using cloud technology to surpass my local hardware.