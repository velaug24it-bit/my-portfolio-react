// Central link config for external 3D cinematic portfolio
export const PORTFOLIO_3D_URL = 'https://3d-cinematic-portfolio-alpha.vercel.app';

export const open3DPortfolio = () => {
  if (PORTFOLIO_3D_URL) {
    window.open(PORTFOLIO_3D_URL, '_blank', 'noopener,noreferrer');
  } else {
    alert('3D cinematic portfolio link will be connected soon!');
  }
};
