---
title: "Sổ Nợ An Tâm: how much is left after several payments?"
description: "I start from the individual payments to design how someone reads the schedule, checks the balance and corrects a transaction."
category: "Project journal"
journey: "thu-giai-phap"
project: "so-no-an-tam"
takeaway: "Payments are the source for the totals. An installment can have several payments, a correction should be traceable, and the progress colors need to match the numbers."
date: "2026-11-29"
order: 4
photo: "soNoCase"
pattern: "grid"
figure:
  title: "Checking one installment and what's left"
  format: "sequence"
  items:
    - heading: "Open the installment"
      text: "Find the loan and read what's due for that installment."
    - heading: "Record each payment"
      text: "Keep the date, amount and installment it applies to."
    - heading: "Check the balance"
      text: "Compare the amount paid, what's left and the next date."
related: ["do-gia-tri-sau-phat-hanh", "chon-cong-nghe-phu-hop", "kanban-zen-studio-ngoai-bang-cong-viec"]
---

## The harder part comes after recording the payment

When I built Sổ Nợ An Tâm, I wanted borrowing and lending in one place. The names, amounts and dates are a beginning. At the end of a month, after several payments, a note and someone's memory may tell different stories about what changed.

I pictured someone making two payments on one installment and checking on a phone. Did the payment go in correctly? How much is left on this installment? Which date matters in the coming week? I want the overview to lead to the detail and put those answers close to each other.

<figure class="insight-inline-photo">
  <img src="/images/insights/ledger-notes.webp" width="960" height="640" loading="lazy" decoding="async" alt="A hand writing in an open notebook on a wooden table.">
  <figcaption>A paper ledger keeps each transaction. The same history needs to be visible in an app so someone can check the balance. <a href="https://pixabay.com/photos/arm-hand-write-planner-planning-1284248/">Photo: Pexels · Pixabay</a></figcaption>
</figure>

## Keep the loan, installment and payment separate

I think in three levels. A loan holds the amount, direction and overall context. An installment has a due date and amount due. A payment has its actual date and amount. I can use that distinction to decide which question each screen answers.

Suppose an installment of one million đồng has a payment of four hundred thousand. The detail should show six hundred thousand remaining and the day the payment was recorded. If the due date passes with an amount left, its status reflects that. A different installment keeps its own figures. These are invented numbers for checking the design.

## Write the calculation before choosing colors

I use green for paid and orange for the part still to watch. I put the amount and label beside the color for small screens and people who find the colors hard to tell apart. The overview and detail should agree when someone asks what was paid.

I keep a test loan with three installments. Pay part of the first, close the app and check the totals after opening it. Pay the rest, compare each installment and screen, then correct one payment and see whether a user can explain the result. The figures should lead back to their records.

<figure class="insight-example insight-example--ledger" data-story-motion>
  <figcaption>Checking an example installment</figcaption>
  <div class="example-balance">
    <div class="example-balance-total"><span>Due for this installment</span><strong>1.000.000 ₫</strong></div>
    <div class="example-balance-rail" aria-hidden="true"><span></span></div>
    <div class="example-balance-labels">
      <div class="example-balance-paid"><span>Paid</span><strong>400.000 ₫</strong></div>
      <div class="example-balance-open"><span>Remaining</span><strong>600.000 ₫</strong></div>
    </div>
  </div>
</figure>

## Decide what the overview should help someone do

With several loans, I want the overview to answer “What should I look at today?” Borrowing and lending need separate labels because they call for different actions. Open loans should be easy to reach, and settled loans still need a history. Totals need labels that say which loans they include.

Ask someone which installment they need to check this week and where they would look. Watch whether they start with dates, direction or a person's name. If they get to the right loan and read paid as remaining, a more prominent button won't answer the question. Clarify the numbers and try again.

## Let people look after their own data

Debt records concern real relationships. People need to know where the data is, who can see it and how to export it. A shared report should have a clear scope and preview. I use invented names, dates and amounts in examples.

I would try export, comparison and recovery with test data. Check whether a copy keeps the dates, amounts, payment history and links between records. For reminders, use fake dates to verify who gets a notice, its time period and what it says. Also try two loans with similar amounts and the same sample name, one borrowed and one lent. Record a payment and read the calendar, overview and detail. Ask which direction each loan belongs to.

## Pick one change we can check

I would start with the way from the overview to a partly paid installment. On a phone, find what's due, open the installment and read the latest payment back. Record a sample transaction, check the total and explain the balance. Repeat the same steps when calculation, filtering or display changes so an improvement in one screen doesn't conceal an error elsewhere. The public project makes the app's scope visible. A trial with users would show what they can check themselves.

## A paper exercise for any ledger

Write three lines on paper: a sample loan with a due date, a part payment and what should remain with the reason. Do the same thing in the app and compare overview and detail. If they agree and you can find the original payment, the tool helps you understand the number rather than just showing it.
