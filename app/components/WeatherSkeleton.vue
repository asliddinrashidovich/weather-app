<template>
  <div class="skeleton">
    <div class="skeleton_main">
      <div class="skeleton_city"></div>
      <div class="skeleton_info"></div>
    </div>

    <div class="skeleton_week">
      <div v-for="n in 7" :key="n" class="skeleton_day"></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.skeleton {
  display: flex;
  flex-direction: column;
  gap: 30px;

  &_main {
    display: flex;
    gap: 50px;
  }

  &_city,
  &_info,
  &_day {
    position: relative;
    overflow: hidden;
    background: #e5e7eb;
    border-radius: 20px;

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      transform: translateX(-100%);
      animation: shimmer 1.5s infinite;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.6),
        transparent
      );
    }
  }

  &_city {
    width: 450px;
    height: 300px;
  }

  &_info {
    flex: 1;
    height: 300px;
  }

  &_week {
    display: flex;
    gap: 20px;
  }

  &_day {
    flex: 1;
    height: 180px;
  }
}

.dark {
  .skeleton_city,
  .skeleton_info,
  .skeleton_day {
    background: #1f2937;

    &::after {
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.08),
        transparent
      );
    }
  }
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}

@media (max-width: 768px) {
  .skeleton {
    &_main {
      flex-direction: column;
      gap: 20px;
    }

    &_city {
      width: 100%;
    }

    &_week {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
    }
  }
}

@media (max-width: 480px) {
  .skeleton {
    &_week {
      grid-template-columns: 1fr;
    }
  }
}
</style>
