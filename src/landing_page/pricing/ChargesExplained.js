import React from 'react';

function ChargesExplained() {
    return ( 
        <>
        <div className='container text-muted'>
            <div className='row mb-5'>
                <h1>Charges explained</h1>
            </div>
            <div className='row'>
                <div className='col'>
                    <p className='fs-4 fw-medium mb-3'>Securities/Commodities transaction tax</p>
                    <p className='fs-6 fw-medium mb-3'>Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. Charged only on selling side when trading intraday or on F&O.</p>
                    <p className='fs-6 fw-medium mb-3'>When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.</p>

                    <p className='fs-4 fw-medium mb-3'>Transaction/Turnover Charges</p>
                    <p className='fs-6 fw-medium mb-3'>Charged by exchanges (NSE, BSE, MCX) on the value of your transactions.</p>
                    <p className='fs-6 fw-medium mb-3'>BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017)</p>
                    <p className='fs-6 fw-medium mb-3'>BSE has revised transaction charges in SS and ST groups to ₹1,00,000 per crore of gross turnover</p>
                    <p className='fs-6 fw-medium mb-3'>BSE has revised transaction charges for group A, B and other non exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate basis w.e.f. December 1, 2022.</p>
                    <p className='fs-6 fw-medium mb-3'>BSE has revised transaction charges in M, MT, TS and MS groups to ₹275 per crore of gross turnover.</p>
                    
                    <p className='fs-4 fw-medium mb-3'>Call & trade</p>
                    <p className='fs-6 fw-medium mb-3'>Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including auto square off orders.</p>

                    <p className='fs-4 fw-medium mb-3'>Stamp charges</p>
                    <p className='fs-6 fw-medium mb-3'>Stamp charges by the Government of India as per the Indian Stamp Act of 1899 for transacting in instruments on the stock exchanges and depositories.</p>

                    <p className='fs-4 fw-medium mb-3'>NRI brokerage charges</p>
                    <ul className='fs-6 fw-medium mb-3'>
                        <li>
                            For a non-PIS account, 0.5% or ₹50 per executed order for equity and F&O (whichever is lower).
                        </li>
                        <li>
                            For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower).
                        </li>
                        <li className='mb-3'>
                            ₹500 + GST as yearly account maintenance charges (AMC) charges.
                        </li>
                    </ul>
                    <p className='fs-4 fw-medium mb-3'>Account with debit balance</p>
                    <p className='fs-6 fw-medium mb-3'>If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</p>
                    <p className='fs-4 fw-medium mb-3'>Charges for Investor's Protection Fund Trust (IPFT) by NSE</p>
                    <ul className='fs-6 fw-medium mb-3'>
                        <li>
                            Equity and Futures - ₹10 per crore + GST of the traded value.
                        </li>
                        <li>
                            Options - ₹50 per crore + GST traded value (premium value).
                        </li>
                        <li className='mb-3'>
                            Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2 per lakh + GST of premium for Options.

                        </li>
                    </ul>


                </div>
                <div className='col'></div>
            </div>
        </div>
       
        </>
     );
}

export default ChargesExplained;