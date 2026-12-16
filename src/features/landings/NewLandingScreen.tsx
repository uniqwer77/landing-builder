import { MyLandingsScreen, type MyLandingsScreenProps } from './MyLandingsScreen';

export type NewLandingScreenProps = Omit<MyLandingsScreenProps, 'defaultModalOpen'>;

export function NewLandingScreen(props: NewLandingScreenProps) {
  return <MyLandingsScreen {...props} defaultModalOpen />;
}
