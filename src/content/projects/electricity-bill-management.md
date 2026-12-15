---
title: "Electricity Bill Management"
summary: "A Tkinter and MySQL-backed DBMS for managing customer accounts and generating electricity bills."
date: 2022-11-27
tags: ["Coursework", "Bachelor's", "Database"]
contributors: ["Sandipan Saha", "Adityawardhan Mishra", "Vedant Dwivedi"]
thumbnail: "/thumbnails/electricity-bill-management.mp4"
github: "https://github.com/adityawardhanm/Electricity-Bill-Management-System"
pdf: "/pdfs/electricity-bill-management-report.pdf"
featured: false
theme:
  background: "#F0F0F0"
  surface: "#F8F8FF"
  accent: "#3C7FB1"
  accentDark: "#1C5A85"
  text: "#000000"
  muted: "#7A7A7A"
  font: "'Century Schoolbook', Georgia, serif"
  shape: "rounded"
  style: "aero"
  wallpaper: "/media/electricity-bill-management/wallpaper.jpg"
---

## Overview

Semester 3 coursework project for the "Database Management System" module: a GUI application for managing electricity customer accounts and billing. Registers customer data (address, meter number, meter reading, account type), calculates the tariff based on account type, and generates invoices, with administrator access to manage the underlying data. 

![Entity-relationship diagram for the Electricity Bill Management System database](/media/electricity-bill-management/EBMS_After_Login.png)

*ER diagram: Customer, Account, Invoice, Tariff, and Administrator entities with their relationships*

## Details

- Tkinter frontend with a MySQL backend
- Supports domestic, industrial, and commercial account types, each with its own tariff calculation
- Admin-level access for database administrators to view and revise customer and billing data

## Review

This was one of the first projects I had ever built with a team, and hence it was very tough for all of us to make sure we distributed the work equally and fairly. I ended up designing the database structure through the practices mentioned in the report, the UI was worked on exclusively by Sandipan, and the report and diagrams were handled by Vedant. The work resulted in all three of us receiving good grades, thanks to a very beautiful and feature-rich GUI and an extensively planned and executed RDBMS. This truly felt like a step up from the [Lukla Airport Management System](/projects/lukla-airport-management-system), where instead of a poorly designed DBMS and code, this was properly researched, understood, and developed. And the GUI element is the cherry on top, as it makes it look like something that could actually be put into production.


Sometimes I look back on such projects and feel they are really small compared to what I can build now with the help of A.I., but this was back in 2022, when ChatGPT had just launched, and using it for serious, meaningful work would have been insane. How times have changed...