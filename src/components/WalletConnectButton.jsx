import React from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

const WalletConnectButton = () => {
  return (
    <div className="wallet-adapter-button-wrapper">
      <WalletMultiButton className="!bg-gradient-primary !text-white !font-semibold !py-2 !px-4 !rounded-lg hover:!opacity-90 !transition-opacity !duration-200 !border-0" />
    </div>
  );
};

export default WalletConnectButton;