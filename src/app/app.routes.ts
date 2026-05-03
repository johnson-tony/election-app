import { Routes } from '@angular/router';

import { HomeComponent } from './pages/user/home/home.component';
import { LiveElectionComponent } from './pages/user/live-election/live-election.component';
import { LiveVotingComponent } from './pages/user/live-election/voting/live-voting.component';
import { ResultComponent } from './pages/user/result/result.component';
import { PastResultsComponent } from './pages/user/past-results/past-results.component';
import { ElectionDetailComponent } from './pages/user/election-detail/election-detail.component';
import { UserCandidatesComponent } from './pages/user/candidates/candidates.component';
import { ElectionResultDetailComponent } from './pages/user/election-result-detail/election-result-detail.component';
import { ConstituencyResultComponent } from './pages/user/constituency-result/constituency-result.component';
import { ConstituencyLivePollComponent } from './pages/user/constituency-live-poll/constituency-live-poll.component';
import { VotingComponent } from './pages/user/voting/voting.component';

import { AdminDashboardComponent } from './pages/admin/dashboard/dashboard.component';
import { ElectionsComponent } from './pages/admin/elections/elections.component';
import { ConstituenciesComponent } from './pages/admin/constituencies/constituencies.component';
import { CandidatesComponent } from './pages/admin/candidates/candidates.component';
import { PartiesComponent } from './pages/admin/parties/parties.component';
import { AdminLoginComponent } from './pages/admin/login/admin-login.component';
import { AdminLayoutComponent } from './pages/admin/layout/admin-layout.component';
import { PastResultsAdminComponent } from './pages/admin/past-results/past-results-admin.component';
import { LiveElectionLayoutComponent } from './pages/user/live-election/layout/live-election-layout.component';

export const routes: Routes = [
  // USER SIDE
  { path: '', component: HomeComponent },
  { path: 'past-results', component: PastResultsComponent },
  {
    path: 'live',
    component: LiveElectionLayoutComponent,
    children: [
      { path: '', component: LiveElectionComponent },
      { path: 'election/:electionName', component: ElectionDetailComponent },
      { path: 'election/:electionName/constituency/:constituencyName', component: LiveVotingComponent },
    ]
  },
  { path: 'result/:state/:year/:constituency', component: ResultComponent },
  { path: 'candidates', component: UserCandidatesComponent },
  { path: 'voting', component: VotingComponent },

  // ADMIN SIDE
  { path: 'admin/login', component: AdminLoginComponent },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'elections', component: ElectionsComponent },
      { path: 'constituencies', component: ConstituenciesComponent },
      { path: 'candidates', component: CandidatesComponent },
      { path: 'parties', component: PartiesComponent },
      { path: 'past-results', component: PastResultsAdminComponent },
    ]
  },
];