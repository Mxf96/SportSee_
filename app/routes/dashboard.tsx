import { useState } from "react";

import { dashboardConfig } from "../config/dashboardConfig";

import {
  addDays,
  getWeeklyDistanceData,
  getAverageWeeklyDistance,
  getHeartRateData,
  getAverageHeartRate,
  getCurrentWeekStats,
  getCurrentWeekPeriod,
  getDistancePeriod,
  getTodayDate,
  formatPeriodLabel,
  formatFullPeriodLabel,
} from "../utils/dashboardData";

import { useUserInfo } from "../hooks/useUserInfo";
import { useUserActivity } from "../hooks/useUserActivity";

import ProfileSummary from "../components/dashboard/ProfileSummary";
import DistanceChart from "../components/dashboard/DistanceChart";
import HeartRateChart from "../components/dashboard/HeartRateChart";
import WeeklyGoalChart from "../components/dashboard/WeeklyGoalChart";
import StatCard from "../components/dashboard/StatCard";

import "../styles/dashboard/dashboard.scss";

export function meta() {
  return [{ title: "Dashboard | SportSee" }];
}

export default function Dashboard() {
  // =========================
  // INFORMATIONS UTILISATEUR
  // =========================

  const { userInfo, isLoading: isUserLoading, error: userError } = useUserInfo();

  // =========================
  // PERIODES INDEPENDANTES
  // =========================

  const today = getTodayDate();
  const currentWeekPeriod = getCurrentWeekPeriod(today);
  const latestDistancePeriod = getDistancePeriod(today);

  const [distanceStart, setDistanceStart] = useState(() => getDistancePeriod().startDate);
  const [heartStart, setHeartStart] = useState(() => getCurrentWeekPeriod().startDate);

  const distanceEnd = addDays(distanceStart, 27);
  const heartEnd = addDays(heartStart, 6);
  const createdAt = userInfo?.profile?.createdAt;
  const isCurrentHeartWeek = heartStart === currentWeekPeriod.startDate;

  // =========================
  // ACTIVITES PAR PERIODE
  // =========================

  const distance = useUserActivity(createdAt ? distanceStart : null, distanceEnd);
  const currentWeek = useUserActivity(createdAt ? currentWeekPeriod.startDate : null, currentWeekPeriod.endDate);
  const selectedHeartWeek = useUserActivity(
    createdAt && !isCurrentHeartWeek ? heartStart : null,
    heartEnd,
  );

  // La semaine actuelle sert aussi au graphique BPM lorsqu'il affiche cette semaine.
  const heart = isCurrentHeartWeek ? currentWeek : selectedHeartWeek;

  // =========================
  // NAVIGATION
  // =========================

  function moveDistance(days: number) {
    if (!createdAt) return;
    const registrationDate = createdAt;
    setDistanceStart((start) => {
      const next = addDays(start, days);
      if (next > latestDistancePeriod.startDate || addDays(next, 27) < registrationDate) return start;
      return next;
    });
  }

  function moveHeart(days: number) {
    if (!createdAt) return;
    const registrationDate = createdAt;
    setHeartStart((start) => {
      const next = addDays(start, days);
      if (next > currentWeekPeriod.startDate || addDays(next, 6) < registrationDate) return start;
      return next;
    });
  }

  // =========================
  // CHARGEMENT ET ERREURS UTILISATEUR
  // =========================

  if (isUserLoading) {
    return <div className="dashboard"><p>Chargement du dashboard...</p></div>;
  }

  if (userError) {
    return <div className="dashboard"><p role="alert">Erreur : {userError}</p></div>;
  }

  if (!userInfo) {
    return <div className="dashboard"><p>Aucune donnée utilisateur disponible.</p></div>;
  }

  const { profile, statistics } = userInfo;

  // =========================
  // DONNEES DES GRAPHIQUES
  // =========================

  const weeklyDistance = getWeeklyDistanceData(distance.activities, distanceStart);
  const heartRateData = getHeartRateData(heart.activities, heartStart);
  const weekStats = getCurrentWeekStats(currentWeek.activities, today);
  const weeklyGoal = dashboardConfig.weeklyRunGoal;

  return (
    <div className="dashboard">
      {/* PROFIL */}
      <ProfileSummary profile={profile} totalDistance={statistics.totalDistance} />

      {/* PERFORMANCES */}
      <section className="dashboard__section">
        <h2 className="dashboard__section-title">Vos dernières performances</h2>

        <div className="dashboard__performance-grid">
          <DistanceChart
            data={weeklyDistance}
            average={getAverageWeeklyDistance(weeklyDistance)}
            periodLabel={formatPeriodLabel(distanceStart, distanceEnd)}
            onPrevious={() => moveDistance(-28)}
            onNext={() => moveDistance(28)}
            disablePrevious={addDays(distanceStart, -1) < profile.createdAt}
            disableNext={distanceStart >= latestDistancePeriod.startDate}
            isLoading={distance.isLoading}
            error={distance.error}
            isEmpty={!distance.activities.length}
          />

          <HeartRateChart
            data={heartRateData}
            average={getAverageHeartRate(heart.activities)}
            periodLabel={formatPeriodLabel(heartStart, heartEnd)}
            onPrevious={() => moveHeart(-7)}
            onNext={() => moveHeart(7)}
            disablePrevious={addDays(heartStart, -1) < profile.createdAt}
            disableNext={heartStart >= currentWeekPeriod.startDate}
            isLoading={heart.isLoading}
            error={heart.error}
            isEmpty={!heart.activities.length}
          />
        </div>
      </section>

      {/* CETTE SEMAINE : indépendante des périodes sélectionnées */}
      <section className="dashboard__section dashboard__week">
        <div className="dashboard__week-heading">
          <h2 className="dashboard__section-title">Cette semaine</h2>
          <p>{formatFullPeriodLabel(currentWeekPeriod.startDate, currentWeekPeriod.endDate)}</p>
        </div>

        {currentWeek.isLoading ? (
          <p role="status">Chargement des statistiques de la semaine...</p>
        ) : currentWeek.error ? (
          <p role="alert">Erreur : {currentWeek.error}</p>
        ) : (
          <div className="dashboard__week-grid">
            <WeeklyGoalChart sessions={weekStats.sessions} goal={weeklyGoal} />

            <div className="dashboard__week-stats">
              <StatCard label="Durée d'activité" value={weekStats.duration} unit="minutes" />
              <StatCard label="Distance" value={weekStats.distance} unit="kilomètres" variant="danger" />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
