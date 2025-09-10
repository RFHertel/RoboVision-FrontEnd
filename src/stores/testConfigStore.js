// stores/testConfigStore.js
import { defineStore } from 'pinia'
import {
  fetchExperiments,
  createExperiment,
  updateExperiment,
  getExperimentById,
  deleteExperiment
} from '@/services/experimentService'

export const useTestConfigStore = defineStore('testConfig', {
  state: () => ({
    allExperiments: [],
    currentExperiment: {
      id: null,
      experimentName: '',
      testTechnician: '',
      purpose: '',
      Voltage: 0,
      stacks: []
    }
  }),
  actions: {
    async loadAllExperiments() {
      this.allExperiments = await fetchExperiments()
    },
    async createNewExperiment() {
      const newExp = await createExperiment({ ...this.currentExperiment, id: undefined })
      this.allExperiments.push(newExp)
      this.resetCurrent()
    },
    async loadExperiment(experimentId) {
      const exp = await getExperimentById(experimentId)
      if (exp) {
        this.currentExperiment = exp
      }
    },
    async saveCurrentExperiment() {
      if (!this.currentExperiment.id) {
        // create new
        const created = await createExperiment({ ...this.currentExperiment, id: undefined })
        this.currentExperiment.id = created.id
        this.allExperiments.push(created)
      } else {
        // update existing
        const updated = await updateExperiment(this.currentExperiment.id, this.currentExperiment)
        const index = this.allExperiments.findIndex(e => e.id === this.currentExperiment.id)
        if (index !== -1) this.allExperiments.splice(index, 1, updated)
      }
    },
    async deleteCurrentExperiment() {
      if (this.currentExperiment.id) {
        await deleteExperiment(this.currentExperiment.id)
        // remove from local array
        this.allExperiments = this.allExperiments.filter(e => e.id !== this.currentExperiment.id)
        this.resetCurrent()
      }
    },
    resetCurrent() {
      this.currentExperiment = {
        id: null,
        experimentName: '',
        testTechnician: '',
        purpose: '',
        Voltage: 0,
        stacks: []
      }
    }
  }
})