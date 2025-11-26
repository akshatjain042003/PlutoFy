import React from 'react';

import Hero from './Hero';
import Equity_currecy from './Equity_currecy';
import ChargesSec from './ChargesSec';
import DematSec from './DematSec';
import OptionalCharges from './OptionalCharges';
import ChargesExplained from './ChargesExplained';
function PricingPage() {
  return (
    <>
      <Hero />
      <Equity_currecy/>
      <ChargesSec/>
      <DematSec/>
      <OptionalCharges/>
      <ChargesExplained/>
    </>
  );
}

export default PricingPage;